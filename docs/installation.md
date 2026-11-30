# Installation

Installation instructions for icpp-pro

---

*It is recommended to do the installation in a Python virtual environment, like [Miniconda](https://docs.conda.io/en/latest/miniconda.html) or  [venv](https://docs.python.org/3/tutorial/venv.html#creating-virtual-environments)*

## Python version

`icpp-pro` requires python 3.11 or higher

## Install icpp-pro

`icpp-pro` is available via PyPI, for Linux and Mac.

On Windows, use WSL Ubuntu.

```bash
pip install icpp-pro

# verify
$ icpp --version
icpp-pro version: x.y.z
wasi-sdk version: wasi-sdk-X.Y
```


## Install wasi-sdk

Install the [wasi-sdk](https://github.com/WebAssembly/wasi-sdk) compiler with:

```bash
icpp install-wasi-sdk
```

It is skipped when an earlier `icpp install-wasi-sdk` completed for this version of wasi-sdk and its compiler is there, so a CI pipeline that restores `~/.icpp` from a cache can run it every time. `icpp install-wasi-sdk --force` installs it again.

If a wasi-sdk binary is not available for your system, you can build it yourself using the instructions provided [here](https://github.com/WebAssembly/wasi-sdk#build), and then install it in `~/.icpp/wasi-sdk/wasi-sdk-25.0`

After installation of the wasi-sdk compiler, your folder layout must look as follows:

```bash
<Your Home>/
|- .icpp/
|  |-wasi-sdk
|  |  |- wasi-sdk-25.0/
|  |  |  |- bin/
|  |  |  |- lib/
|  |  |  |- share/
```

## Install icp-cli

`icp` is the command-line interface for managing your Internet Computer project.
icpp-pro requires **icp-cli 1.2.0 or higher**.

You install it with `npm`:

```bash
npm install -g @icp-sdk/icp-cli
```

Except on macOS on Intel: icp-cli 1.9.0 dropped that platform, so install 1.8.0 there:

```bash
npm install -g @icp-sdk/icp-cli@1.8.0
```

Verify it works with:

```bash
icp --version
```

### Create an identity

icp-cli does not ship with any identities, so create one. It can have any name:

```bash
icp identity new my-project-testing --storage plaintext
```

You then name it explicitly when you deploy and when you test:

```bash
icp deploy --environment local --yes --identity my-project-testing
pytest --network=local --identity my-project-testing
```

To avoid repeating it, name it once per project instead:

```bash
export ICPP_PRO_TEST_IDENTITY=my-project-testing
pytest --network=local
```

!!! note "Nothing switches your machine's active identity"
    There is deliberately no `icp identity default <name>` step. That setting is machine-wide
    and persistent, so icpp-pro never reads or writes it: running your tests cannot disturb
    the identity you use for mainnet work, and nothing another process does to it can disturb
    a test run. See [Migrating to 6.0.0](migrating-to-6.0.0.md).

!!! tip "`--storage plaintext` is required"
    icpp-pro exports the key to sign locally, so a password-protected identity cannot be used.

## Install Clang compiler

The Clang compiler toolchain is required for two reasons:
1. The `wasi2ic` utility is written in Rust, and Rust requires a Clang compiler
2. The `icpp build-native` command uses it to build a debug executable for interactive debugging in VS Code.

For each platform, it works slightly different to install it.

### Linux (Ubuntu)

```bash
# Install clang++-21
wget https://apt.llvm.org/llvm.sh
chmod +x llvm.sh
sudo ./llvm.sh 21
	
# Create soft links for compiler executables
sudo ln --force -s /usr/bin/clang-21 /usr/bin/clang
sudo ln --force -s /usr/bin/clang++-21 /usr/bin/clang++
```

### Mac

[Install Xcode Command Line Tools](https://mac.install.guide/commandlinetools/2.html), which includes the Clang compiler.

## Install Rust compiler

The Rust compiler toolchain is required for the `wasi2ic` utility, which is written in Rust.

After installation of `icpp-pro`, you install it with:

```
icpp install-rust
```

Notes: 

- it is skipped when an earlier `icpp install-rust` completed for this version of icpp-pro and its tools are there; `icpp install-rust --force` installs it again. `icpp install-rust` does an install that stopped partway again; a build does not check for that, so run `icpp install-rust` after an install was cut off.

- we install it in ~/.icpp/rust, and it will not interfere with your system's Rust installation.


## Optional: Install didc

`didc` is a very handy tool for translating candid between text format and the raw byte format. 

You will use this tool when creating unit and smoke tests based on the raw byte format.

It is also what `icpp build-wasm` uses to generate the Javascript & Typescript
bindings from your `.did` file. If `didc` is not installed, that step is skipped
with a notice - pass `--generate-bindings no` if you do not need the bindings.

### Linux

You can install with `curl` from https://github.com/dfinity/candid/releases:

```bash
# Get the latest version and store in VERSION_DIDC
# eg. 2023-07-11
export VERSION_DIDC=`curl --silent "https://api.github.com/repos/dfinity/candid/releases/latest" | grep -e '"tag_name"' | cut -c 16-25`

# download & install
wget https://github.com/dfinity/candid/releases/download/${VERSION_DIDC}/didc-linux64
sudo mv didc-linux64 /usr/local/bin/didc
chmod +x /usr/local/bin/didc
```

Verify it works with:

```bash
didc --version

$ didc encode '("hello C++")'
4449444c0001710968656c6c6f20432b2b

$ didc decode 4449444c0001710968656c6c6f20432b2b
("hello C++")
```



### Mac

You can install with `curl` from https://github.com/dfinity/candid/releases:

```bash
# Get the latest version and store in VERSION_DIDC
# eg. 2023-07-11
export VERSION_DIDC=`curl --silent "https://api.github.com/repos/dfinity/candid/releases/latest" | grep -e '"tag_name"' | cut -c 16-25`

# download & install
wget https://github.com/dfinity/candid/releases/download/${VERSION_DIDC}/didc-macos
sudo mv didc-macos /usr/local/bin/didc
chmod +x /usr/local/bin/didc
```

Verify it works with:

```bash
didc --version

% didc encode '("hello C++")'
4449444c0001710968656c6c6f20432b2b

% didc decode 4449444c0001710968656c6c6f20432b2b
("hello C++")
```


## Optional: Install VS Code

Install VS Code, with these extensions:

| Extension                                                    | Author         | Description                                                  |
| ------------------------------------------------------------ | -------------- | ------------------------------------------------------------ |
| C/C++                                                        | Microsoft      | C/C++ IntelliSense, debugging, and code browsing.            |
| C/C++ Extension Pack                                         | Microsoft      | Popular extensions for C++ development in Visual Studio Code. |
| [CodeLLDB](https://github.com/vadimcn/vscode-lldb/blob/v1.8.1/MANUAL.md) | Vadim Chugunov | A native debugger powered by [LLDB](https://lldb.llvm.org/status/goals.html) |

### Configure VS Code

To configure VS Code for use with icpp, add two files to a `.vscode` directory at the root of your project.

#### File: `.vscode/launch.json`

Add this file will allow you to start the debugger and set breakpoints in your C++ smart contract code:

**For Linux**:

```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "type": "lldb",
            "request": "launch",
            "name": "Debug mockic.exe",
            "program": "${workspaceFolder}/greet/build-native/mockic.exe",
            "args": [],
            "cwd": "${workspaceFolder}"
        }
    ]
}
```

**For Mac**:

```json
{
    "version": "0.2.0",
    "configurations": [
        {
          "type": "cppdbg",
          "MIMode": "lldb",
          "request": "launch",
          "name": "Debug mockic.exe",
          "program": "${workspaceFolder}/greet/build-native/mockic.exe",
          "args": [],
          "cwd": "${workspaceFolder}"
      }
    ]
}
```

#### File: `.vscode/c_cpp_properties.json`

Adding this file will provide C++ code checking & completion in the editor.

**For Linux**:

```json
{
    "configurations": [
        {
            "name": "Linux",
            "includePath": [
                "${workspaceFolder}/**"
            ],
            "defines": [],
            "compilerPath": "/usr/bin/clang++",
            "cStandard": "c17",
            "cppStandard": "c++20",
            "intelliSenseMode": "linux-clang-x64"
        }
    ],
    "version": 4
}
```

**For Mac**:

```json
{
    "configurations": [
        {
            "name": "Mac",
            "includePath": [
                "${workspaceFolder}/**"
            ],
            "defines": [],
            "compilerPath": "/usr/bin/clang++",
            "cStandard": "c17",
            "cppStandard": "c++20",
            "intelliSenseMode": "macos-clang-x64"
        }
    ],
    "version": 4
}
```