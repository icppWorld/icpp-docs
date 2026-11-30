# File & Data Persistence


Files & data in a C++ canister are persisted as follows:

|         What       | Files     | Data in static memory | Other data |
| ------------------ | --------- | --------------------- | ---------- |
| canister install   | deleted   |       deleted         |  deleted   |
| canister reinstall | deleted   |       deleted         |  deleted   |
| canister upgrade   | saved     |       deleted         |  deleted   |
| update call        | updated   |       updated         |  unchanged |
| query call         | unchanged |       unchanged       |  unchanged |
         

Under the hood, the following happens:

- Files are stored in the canisters `stable memory`, by the file system of [ic-wasi-polyfill](https://github.com/wasm-forge/ic-wasi-polyfill)
- The `C++ static memory segment` is using the canisters `Orthogonal Persistence`

To see it in action, please review the following demos:

- [files](https://github.com/icppWorld/icpp-demos/tree/main/canisters/files): A demo of the virtual file system: open/close/read/write, ascii & binary, upload/download
- [counter](https://github.com/icppWorld/icpp-demos/tree/main/canisters/counter): An Orthogonal Persistence demo for `uint64_t`
- [counters](https://github.com/icppWorld/icpp-demos/tree/main/canisters/counters): An Orthogonal Persistence demo for `std::vector`
- [counter4me](https://github.com/icppWorld/icpp-demos/tree/main/canisters/counter4me): An Orthogonal Persistence demo for `std::unordered_map<std::string, uint64_t>`
- [memory](https://github.com/icppWorld/icpp-demos/tree/main/canisters/memory): Orthogonal Persistence of C++ Data Structures on the Internet Computer: A Study

## The chunk size of the file system

The file system stores files in chunks of 16 KiB. Set `stable_fs_chunk_size` in the `[build-wasm]` table of `icpp.toml` to choose another size: 4096, 8192, 16384, 32768 or 65536 bytes.

```toml
[build-wasm]
stable_fs_chunk_size = 65536
```

A larger chunk makes large files cheaper and small files bigger:

- **Every file and every folder takes at least one chunk** for its metadata, and the data of a file rounds up to whole chunks. An empty file in a folder of its own takes 8 KiB at 4 KiB chunks, 32 KiB at 16 KiB and 128 KiB at 64 KiB.
- **Writing and truncating large files costs fewer instructions with larger chunks.** Reading costs about the same, 3-8M instructions for 1.9 MB, at every size.

Measured on a local replica: the instructions per call for a 3 GB file, and the stable memory of an empty file:

| Chunk  | Append 1 MB | Truncate by 1 GiB | Empty file in its own folder |
|--------|-------------|-------------------|------------------------------|
| 4 KiB  | 24-30M      | 21-36B            | 8 KiB                        |
| 16 KiB | 8-10M       | 5-9B              | 32 KiB                       |
| 32 KiB | 6-7M        | 2-4B              | 64 KiB                       |
| 64 KiB | 5M          | 1-2B              | 128 KiB                      |

At 4 KiB chunks, a truncate by 1 GiB comes close to the limit of 40B instructions per call: truncate in smaller steps.

**The size is fixed once the file system holds a file.**

- A canister installed with a `stable_fs_chunk_size` keeps that size for good. An upgrade to a build with another size traps, so the upgrade fails and the canister keeps running its old code, with its files intact. Build the upgrade with the size the canister was installed with.
- A build without `stable_fs_chunk_size` keeps the size the file system has, and a new canister built without it gets 16 KiB. So keep the key in every build: a reinstall, or a deploy to another network, without it gives 16 KiB.
- An existing canister, installed without the key, has 16 KiB: adding the key with another size makes its upgrade trap.
- To change the size, reinstall the canister: that deletes its files.

In a native build, the Mock IC uses the files of your computer, which have no chunks: the setting has no effect there.

## Writing a file over several calls

A file that is written over several calls, e.g. uploaded in chunks, must be
reopened without emptying it. An `std::ofstream` opened with `std::ios::out`
alone, like fopen `"w"`, truncates the file:

```C++
// The first chunk: create the file, or empty it
std::ofstream file(path, std::ios::binary);

// Every later chunk: keep what is there, and write at the offset
std::fstream file(path, std::ios::binary | std::ios::in | std::ios::out);
file.seekp(offset);
file.write(chunk.data(), chunk.size());
```

To add at the end instead, open it with `std::ios::app`.

icpp-pro 7.0.0rc3 and higher truncate like POSIX. Before, a truncated file kept
its earlier chunks in stable memory, and a write at an offset made them visible
again, so code that reopened a file with `std::ios::out` alone appeared to work.

## Upgrade hooks

A canister can export `canister_pre_upgrade` and `canister_post_upgrade`. The
IC calls `canister_pre_upgrade` on the old wasm right before an upgrade
replaces it, and `canister_post_upgrade` on the new wasm right after.

Construct an `IC_API` with the entry point of the hook, just like in any other
endpoint:

```C++
{%include "../../icpp-demos/canisters/files/src/upgrade_hooks.h"
  start="// docs start: upgrade_hooks_h\n"
  end="// docs end: upgrade_hooks_h"
%}
```

```C++
{%include "../../icpp-demos/canisters/files/src/upgrade_hooks.cpp"
  start="// docs start: upgrade_hooks\n"
  end="// docs end: upgrade_hooks"
%}
```

Keep in mind:

- **A trap in `canister_pre_upgrade` aborts the upgrade**, and the old wasm
  stays installed. Keep the hook small.
- Use icpp-pro 6.1.0 or higher. Older releases trap when you construct an
  `IC_API` inside `canister_pre_upgrade`.
- An upgrade has no caller message to reply to: do not call `to_wire` in
  either hook, nor `from_wire` in `canister_pre_upgrade`, which receives no
  argument.
- Data on the Wasm heap is deleted by an upgrade, files are saved (see the
  table above). Persist what a hook must hand over in a file.
- Do not use the raw stable memory API: the files live in stable memory.

The full example is the
[files](https://github.com/icppWorld/icpp-demos/tree/main/canisters/files)
demo.
