# API Reference

API Reference

---


## Try it out

[Try it out in Candid UI](https://a4gq6-oaaaa-aaaab-qaa4q-cai.raw.icp0.io/?id=yspln-ziaaa-aaaag-acoba-cai)

The **API Reference** example code can be found in Github repo [icpp-demos](https://github.com/icppWorld/icpp-demos/tree/main/canisters/api_reference).

## CandidTypes

### Candid / C++ conversion tables

| CandidType          | Candid    | C++           | Example                         |
| ------------------- | --------- | ------------- | ------------------------------- |
| CandidTypeBool      | bool      | bool          | [example](#candidtypebool)      |
| CandidTypeEmpty     | empty     | -             | -                               |
| CandidTypeFloat32   | float32   | float         | [example](#candidtypefloat32)   |
| CandidTypeFloat64   | float64   | double        | [example](#candidtypefloat64)   |
| CandidTypeInt8      | int8      | int8_t        | [example](#candidtypeint8)      |
| CandidTypeInt16     | int16     | int16_t       | [example](#candidtypeint16)     |
| CandidTypeInt32     | int32     | int32_t       | [example](#candidtypeint32)     |
| CandidTypeInt64     | int64     | int64_t       | [example](#candidtypeint64)     |
| CandidTypeInt       | int       | __int128_t    | [example](#candidtypeint)       |
| CandidTypeNat8      | nat8      | uint8_t       | [example](#candidtypenat8)      |
| CandidTypeNat16     | nat16     | uint16_t      | [example](#candidtypenat16)     |
| CandidTypeNat32     | nat32     | uint32_t      | [example](#candidtypenat32)     |
| CandidTypeNat64     | nat64     | uint64_t      | [example](#candidtypenat64)     |
| CandidTypeNat       | nat       | __uint128_t   | [example](#candidtypenat)       |
| CandidTypeNull      | null      | -             | -                               |
| CandidTypeOpt       | opt       | std::optional | [example](#candidtypeopt)       |
| CandidTypePrincipal | principal | std::string   | [example](#candidtypeprincipal) |
| CandidTypeRecord    | record    | *custom*      | [example](#candidtyperecord)    |
| CandidTypeText      | text      | std::string   | [example](#candidtypetext)      |
| CandidTypeValue     | *any*     | CandidValue   | [example](#candidtypevalue)     |
| CandidTypeVec       | vec       | std::vector   | [example](#candidtypevec)       |
| CandidTypeVariant   | variant   | *custom*      | [example](#candidtypevariant)   |

### Decoding untrusted messages

Anyone can call a public method of your canister, with any bytes as its argument. The Candid decoder checks the message before it trusts it, and traps with a clear message when it is malformed: a missing `DIDL` header, a type index out of range, a value that is cut short, or a type on the wire that does not coerce to the one you expect. From 7.1.0rc1 it follows the Candid specification: see [Candid compliance](candid-compliance.md) for what it accepts and rejects.

Because the canister pays for every instruction it runs, the decoder also limits the work a single message can cause:

| Limit                                                 | Value     |
|-------------------------------------------------------|-----------|
| Nesting depth of values, also of skipped ones         | 128       |
| Values that take no bytes on the wire, per message    | 1,000,000 |
| Entries in the type table                             | 10,000    |

A value that takes no bytes on the wire is a `null`, a `reserved`, or a record whose fields are all such values. Their count is not limited by the size of the message: a vec can declare any number of them, and record types that share a field type can make their number grow exponentially with the nesting depth. The decoder counts each of them, and holds them once (see [limits](candid-compliance.md#limits)). A message over a limit traps.

To decode 128 levels, icpp-pro links every canister with a 1 MiB stack (`-Wl,-z,stack-size=1048576`), instead of wasm-ld's default of 64 KiB. The stack sits first in memory (`-Wl,--stack-first`), so a canister that runs out of it traps with `heap out of bounds` instead of overwriting its data.

The link flags every canister needs are always applied, first on the link line: the reactor model, the exports, the stack and the timer export (`WASM_LD_REQUIRED_FLAGS`). A non-empty `cpp_link_flags_defaults` in the `[build-wasm]` table of your `icpp.toml` replaces only the optional defaults, `-Wl,--lto-O3 -Wl,--strip-debug` (`WASM_LDFLAGS`). `cpp_link_flags` comes last, so a flag there wins: a larger stack, e.g. `-Wl,-z,stack-size=8388608`, replaces the 1 MiB one. Do not set a smaller one. `python3 -c "import icpp.config_default as c; print(c.WASM_LD_REQUIRED_FLAGS, c.WASM_LDFLAGS)"`, run in the Python environment where icpp-pro 7.1.0 or later is installed, prints both. Before icpp-pro 7.1.0, `cpp_link_flags_defaults` replaced the required flags too, so with those versions it must repeat every one of them: all the flags in `WASM_LDFLAGS`, which then held the required ones as well. There, `python3 -c "import icpp.config_default as c; print(c.WASM_LDFLAGS)"` prints them. A native build runs with the operating system's stack.

---

### CandidTypeBool

A class to convert between Candid `bool` and C++ `bool`. 

*Declaration:*

```C++
// candid.h
class CandidTypeBool {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_bool.h"
  start="// docs start: demo_candid_type_bool\n"
  end="// docs end: demo_candid_type_bool"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_bool.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_bool.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_bool.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_bool\n"
  end="// docs end: demo_candid_type_bool"
%}
};
```

---

### CandidTypeFloat32

A class to convert between Candid `float32` and C++ `float`.

*Declaration:*

```C++
// candid.h
class CandidTypeFloat32 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_float32.h"
  start="// docs start: demo_candid_type_float32\n"
  end="// docs end: demo_candid_type_float32"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_float32.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_float32.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_float32.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_float32\n"
  end="// docs end: demo_candid_type_float32"
%}
};
```

---

### CandidTypeFloat64

A class to convert between Candid `float64` and C++ `double`.

*Declaration:*

```C++
// candid.h
class CandidTypeFloat64 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_float64.h"
  start="// docs start: demo_candid_type_float64\n"
  end="// docs end: demo_candid_type_float64"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_float64.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_float64.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_float64.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_float64\n"
  end="// docs end: demo_candid_type_float64"
%}
};
```

---

### CandidTypeInt8

A class to convert between Candid `int8` and C++ `int8_t`.

*Declaration:*

```C++
// candid.h
class CandidTypeInt8 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_int8.h"
  start="// docs start: demo_candid_type_int8\n"
  end="// docs end: demo_candid_type_int8"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_int8.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_int8.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_int8.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_int8\n"
  end="// docs end: demo_candid_type_int8"
%}
};
```

---

### CandidTypeInt16

A class to convert between Candid `int16` and C++ `int16_t`.

*Declaration:*

```C++
// candid.h
class CandidTypeInt16 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_int16.h"
  start="// docs start: demo_candid_type_int16\n"
  end="// docs end: demo_candid_type_int16"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_int16.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_int16.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_int16.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_int16\n"
  end="// docs end: demo_candid_type_int16"
%}
};
```

---

### CandidTypeInt32

A class to convert between Candid `int32` and C++ `int32_t`.

*Declaration:*

```C++
// candid.h
class CandidTypeInt32 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_int32.h"
  start="// docs start: demo_candid_type_int32\n"
  end="// docs end: demo_candid_type_int32"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_int32.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_int32.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_int32.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_int32\n"
  end="// docs end: demo_candid_type_int32"
%}
};
```

---

### CandidTypeInt64

A class to convert between Candid `int64` and C++ `int64_t`.

*Declaration:*

```C++
// candid.h
class CandidTypeInt64 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_int64.h"
  start="// docs start: demo_candid_type_int64\n"
  end="// docs end: demo_candid_type_int64"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_int64.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_int64.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_int64.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_int64\n"
  end="// docs end: demo_candid_type_int64"
%}
};
```

---

### CandidTypeInt

A class to convert between Candid `int` and C++ `__int128_t`.

*Declaration:*

```C++
// candid.h
class CandidTypeInt {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_int.h"
  start="// docs start: demo_candid_type_int\n"
  end="// docs end: demo_candid_type_int"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_int.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_int.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_int.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_int\n"
  end="// docs end: demo_candid_type_int"
%}
};
```

---

### CandidTypeNat8

A class to convert between Candid `int8` and C++ `uint8_t`.

*Declaration:*

```C++
// candid.h
class CandidTypeNat8 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_nat8.h"
  start="// docs start: demo_candid_type_nat8\n"
  end="// docs end: demo_candid_type_nat8"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_nat8.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_nat8.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_nat8.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_nat8\n"
  end="// docs end: demo_candid_type_nat8"
%}
};
```

---

### CandidTypeNat16

A class to convert between Candid `int16` and C++ `uint16_t`.

*Declaration:*

```C++
// candid.h
class CandidTypeNat16 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_nat16.h"
  start="// docs start: demo_candid_type_nat16\n"
  end="// docs end: demo_candid_type_nat16"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_nat16.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_nat16.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_nat16.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_nat16\n"
  end="// docs end: demo_candid_type_nat16"
%}
};
```

---

### CandidTypeNat32

A class to convert between Candid `int32` and C++ `uint32_t`.

*Declaration:*

```C++
// candid.h
class CandidTypeNat32 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_nat32.h"
  start="// docs start: demo_candid_type_nat32\n"
  end="// docs end: demo_candid_type_nat32"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_nat32.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_nat32.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_nat32.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_nat32\n"
  end="// docs end: demo_candid_type_nat32"
%}
};
```

---

### CandidTypeNat64

A class to convert between Candid `int64` and C++ `int64_t`.

*Declaration:*

```C++
// candid.h
class CandidTypeNat64 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_nat64.h"
  start="// docs start: demo_candid_type_nat64\n"
  end="// docs end: demo_candid_type_nat64"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_nat64.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_nat64.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_nat64.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_nat64\n"
  end="// docs end: demo_candid_type_nat64"
%}
};
```

---

### CandidTypeNat

A class to convert between Candid `int` and C++ `__uint128_t`.

*Declaration:*

```C++
// candid.h
class CandidTypeNat {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_nat.h"
  start="// docs start: demo_candid_type_nat\n"
  end="// docs end: demo_candid_type_nat"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_nat.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_nat.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_nat.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_nat\n"
  end="// docs end: demo_candid_type_nat"
%}
};
```

---

### CandidTypeOpt

A group of classes to convert between Candid `opt candid-type` and C++ `std::optional<C++ type>`.


| CandidTypeOpt          | Candid        | C++                         | Example                     |
| ---------------------- | ------------- | --------------------------- | --------------------------- |
| CandidTypeOptBool      | opt bool      | std::optional<bool\>        | [example](#candidtypeopt_1) |
| *not supported*        | opt empty     | *not supported*             | -                           |
| CandidTypeOptFloat32   | opt float32   | std::optional<float\>       | [example](#candidtypeopt_1) |
| CandidTypeOptFloat64   | opt float64   | std::optional<double\>      | [example](#candidtypeopt_1) |
| CandidTypeOptInt8      | opt int8      | std::optional<int8_t\>      | [example](#candidtypeopt_1) |
| CandidTypeOptInt16     | opt int16     | std::optional<int16_t\>     | [example](#candidtypeopt_1) |
| CandidTypeOptInt32     | opt int32     | std::optional<int32_t\>     | [example](#candidtypeopt_1) |
| CandidTypeOptInt64     | opt int64     | std::optional<int64_t\>     | [example](#candidtypeopt_1) |
| CandidTypeOptInt       | opt int       | std::optional<__int128_t\>  | [example](#candidtypeopt_1) |
| CandidTypeOptNat8      | opt nat8      | std::optional<uint8_t\>     | [example](#candidtypeopt_1) |
| CandidTypeOptNat16     | opt nat16     | std::optional<uint16_t\>    | [example](#candidtypeopt_1) |
| CandidTypeOptNat32     | opt nat32     | std::optional<uint32_t\>    | [example](#candidtypeopt_1) |
| CandidTypeOptNat64     | opt nat64     | std::optional<uint64_t\>    | [example](#candidtypeopt_1) |
| CandidTypeOptNat       | opt nat       | std::optional<__uint128_t\> | [example](#candidtypeopt_1) |
| *not supported*        | opt null      | *not supported*             | -                           |
| CandidTypeOptPrincipal | opt principal | std::optional<std::string\> | [example](#candidtypeopt_1) |
| CandidTypeOptText      | opt text      | std::optional<std::string\> | [example](#candidtypeopt_1) |


*Declaration:*

```C++
// candid.h
class CandidTypeOptBool {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_bool.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptFloat32 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_float32.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptFloat64 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_float64.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptInt8 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_int8.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptInt16 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_int16.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptInt32 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_int32.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptInt64 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_int64.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptInt {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_int.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptNat8 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_nat8.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptNat16 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_nat16.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptNat32 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_nat32.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptNat64 {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_nat64.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptNat {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_nat.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptPrincipal {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_principal.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}

class CandidTypeOptText {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_opt_text.h"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_opt.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_opt.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_opt.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_opt\n"
  end="// docs end: demo_candid_type_opt"
%}
};
```

---

### CandidTypePrincipal

A class to convert between Candid `principal` and C++ `std::string`. 

The value of the string follows the [ID Encoding Specification](https://internetcomputer.org/docs/current/references/id-encoding-spec).

*Declaration:*

```C++
// candid.h
class CandidTypePrincipal {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_principal.h"
  start="// docs start: demo_candid_type_principal\n"
  end="// docs end: demo_candid_type_principal"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_principal.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_principal.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_principal.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_principal\n"
  end="// docs end: demo_candid_type_principal"
%}
};
```

---

### CandidTypeRecord

A class to convert between Candid `record` and C++. 

A CandidTypeRecord is a like a dictionary, constructed from multiple Candid types.

**Decoding takes the fields you declare, and skips the others.** A record on the wire may have more fields than the record you decode it into, of any type, at any position: they are decoded and discarded (Candid's record width subtyping). That holds at every level, also for a record in a variant, an opt or a vec. So a service can add a field to a reply, and a caller built before that keeps working. An `opt` field you declare that is not on the wire is left empty. A field you declare that is not on the wire, and is not an `opt`, traps.

**A field that may be absent: `append_optional`.** For a field a service added in a later version, declare it with `record.append_optional("name", CandidTypeNat{&v}, &on_wire)`: it is decoded when it is on the wire, and left as it is when not; the optional `bool *on_wire` tells which. It encodes exactly like `append`. So a caller can decode a new field, and still work against an older version of the service.

*Declaration:*

```C++
// candid.h
class CandidTypeRecord {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_record.h"
  start="// docs start: demo_candid_type_record\n"
  end="// docs end: demo_candid_type_record"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_record.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_record.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_record.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_record\n"
  end="// docs end: demo_candid_type_record"
%}
};
```

---

### CandidTypeText

A class to convert between Candid `text` and C++ `std::string`. 

*Declaration:*

```C++
// candid.h
class CandidTypeText {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_text.h"
  start="// docs start: demo_candid_type_text\n"
  end="// docs end: demo_candid_type_text"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_text.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_text.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_text.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_text\n"
  end="// docs end: demo_candid_type_text"
%}
};
```

---

### CandidTypeVariant

A class to convert between Candid `variant` and C++. 

A CandidTypeVariant is similar to the CandidTypeRecord, but it can only store one 'label: value' out of multiple allowed variants.

*Declaration:*

```C++
// candid.h
class CandidTypeVariant {
public:
{%include "../../icpp-pro/icpp-candid/src/icpp_candid/candid/candid_type_variant.h"
  start="// docs start: demo_candid_type_variant\n"
  end="// docs end: demo_candid_type_variant"
%}
}
```

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_candid_type_variant.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_variant.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_candid_type_variant.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_candid_type_variant\n"
  end="// docs end: demo_candid_type_variant"
%}
};
```

---

### CandidTypeVec

A group of classes to convert between Candid `vec candid-type` and C++ `std::vector<C++ type>`.

| CandidTypeVec          | Candid        | C++                       | Example |
| ---------------------- | ------------- | ------------------------- | ---- |
| CandidTypeVecBool      | vec bool      | std::vector<bool\>        |      |
| *not supported*        | vec empty     | *not supported*           |      |
| CandidTypeVecFloat32   | vec float32   | std::vector<float\>       |      |
| CandidTypeVecFloat64   | vec float64   | std::vector<double\>      |      |
| CandidTypeVecInt8      | vec int8      | std::vector<int8_t\>      |      |
| CandidTypeVecInt16     | vec int16     | std::vector<int16_t\>     |      |
| CandidTypeVecInt32     | vec int32     | std::vector<int32_t\>     |      |
| CandidTypeVecInt64     | vec int64     | std::vector<int64_t\>     |      |
| CandidTypeVecInt       | vec int       | std::vector<__int128_t\>  |      |
| CandidTypeVecNat8      | vec nat8      | std::vector<uint8_t\>     |      |
| CandidTypeVecNat16     | vec nat16     | std::vector<uint16_t\>    |      |
| CandidTypeVecNat32     | vec nat32     | std::vector<uint32_t\>    |      |
| CandidTypeVecNat64     | vec nat64     | std::vector<uint64_t\>    |      |
| CandidTypeVecNat       | vec nat       | std::vector<__uint128_t\> |      |
| CandidTypeVecOf        | vec null      | -                         |      |
| CandidTypeVecPrincipal | vec principal | std::vector<std::string\> |      |
| CandidTypeVecText      | vec text      | std::vector<std::string\> |      |
| CandidTypeVecBlob      | vec blob      | std::vector<std::vector<uint8_t\>\> |      |

`vec blob` (a `vec` of `vec nat8`) is used for example for the derivation paths of threshold signatures.

**A vec of any element type: `CandidTypeVecOf`.** For a `vec` whose elements are records with `opt`, record, variant or vec fields, variants with payloads, or vecs of those:

```C++
// vec record { id : nat64; note : opt text; kind : variant { a; b : nat } }
struct Item {
  uint64_t id{0};
  std::optional<std::string> note;
  std::string kind;
  __uint128_t amount{0};
};
CandidType item_type(Item &item) {
  CandidTypeVariant kind{&item.kind};
  kind.append("a", CandidTypeNull{});
  kind.append("b", CandidTypeNat{&item.amount});
  CandidTypeRecord r;
  r.append("id", CandidTypeNat64{&item.id});
  r.append("note", CandidTypeOptText{&item.note});
  r.append("kind", kind);
  return r;
}

// Decode: make_element returns a fresh element whose pointers point at the
// scratch item; element_done runs after each element is decoded
Item item;
std::vector<Item> items;
ic_api.from_wire(CandidTypeVecOf(
    [&]() -> CandidType { item = {}; return item_type(item); },
    [&]() { items.push_back(item); }));

// Encode: the element type, and the elements. Each element must have the
// element type: for a variant, append every case, and select one by label.
std::vector<CandidType> elements;
for (const Item &it : items) elements.push_back(item_value(it));
ic_api.to_wire(CandidTypeVecOf(item_value(Item{}), elements));
```

Width subtyping holds in the elements too. `CandidTypeVecOf` can be an argument, a record field, a variant case or the element of another `CandidTypeVecOf`. Its elements can also be `null` or an `opt`, such as `CandidTypeNull{}` or `CandidTypeOptNat{&o}`: each element is given to `element_done`, also of a `vec null` of a million elements (see [limits](candid-compliance.md#limits)).

### CandidTypeOptOf

An `opt` of any type, also of a record, variant, vec, func or another opt, which can also be `null`: a null still carries its content type on the wire.

```C++
// Encode: the content type, and the value if there is one
ic_api.to_wire(CandidTypeOptOf(item_value(Item{})));                 // null
ic_api.to_wire(CandidTypeOptOf(item_value(Item{}), item_value(it)));  // opt it

// Decode: a function that returns the content, with pointers to where its
// values go, and where to store whether there was a value
Item item;
bool has_value{false};
ic_api.from_wire(CandidTypeOptOf(
    [&]() -> CandidType { return item_type(item); }, &has_value));
```

### CandidTypeFunc

A reference to a method of a canister, `func`: for example the transform query of an [HTTPS outcall](#https-outcalls), which `IC_Management::http_request` builds for you.

```C++
CandidTypeFunc transform{ic_api.get_canister_self(), "transform"};
transform.append_arg(transform_args_type); // the types of the arguments
transform.append_ret(result_type);         // the types of the results
transform.set_query();                     // or set_composite_query(), set_oneway()
```

To decode one, give it the variables for the canister (as text) and the method, and the type you expect. A reference decodes when its type on the wire is a subtype of it:

```C++
std::string canister, method;
CandidTypeFunc f{&canister, &method};
f.append_arg(CandidTypeText{});
f.append_ret(CandidTypeNat{});
f.set_query();
ic_api.from_wire(f);
```

### CandidTypeService

A reference to a canister, `service`, with the types of its methods.

```C++
CandidTypeFunc greet;
greet.append_arg(CandidTypeText{});
greet.append_ret(CandidTypeText{});
greet.set_query();

// Encode
CandidTypeService service{CandidTypePrincipal{"aaaaa-aa"}};
service.append_method("greet", greet);
ic_api.to_wire(service);

// Decode: it decodes when its type on the wire is a subtype of this one
std::string canister;
CandidTypeService expected{&canister};
expected.append_method("greet", greet);
ic_api.from_wire(expected);
```

### CandidTypeValue

A value of any type, recursive types included, as a `CandidValue`. The type is a `CandidTypeGraph`: a recursive type is a node made with `reserve()`, and filled in with `define()` once its parts exist. From 7.1.0rc2.

```C++
// type List = opt record { head : int; tail : List }
static const uint32_t HEAD = CandidTypeGraph::idl_hash("head");
static const uint32_t TAIL = CandidTypeGraph::idl_hash("tail");

int list_type(CandidTypeGraph &g) {
  int list = g.reserve();
  CandidGraphNode n;
  n.kind = CandidKind::Opt;
  n.inner = g.record({{HEAD, CandidTypeGraph::prim(CandidKind::Int)},
                      {TAIL, list}});
  g.define(list, n);
  return list;
}
```

To encode, give the value. `CandidTextValue::parse` makes one from text, or build the `CandidValue` yourself:

```C++
CandidTypeGraph g;
int list = list_type(g);
std::vector<CandidValue> v;
std::string err;
CandidTextValue::parse("(opt record { head = 1; tail = opt record { head = 2; tail = null } })",
                       g, {list}, v, err);
ic_api.to_wire(CandidTypeValue{g, list, v[0]});
```

To decode, give where the value goes, and walk it. An `opt` holds 0 or 1 `items`, and `field(id)` gives a record's field:

```C++
CandidTypeGraph g;
int list = list_type(g);
CandidValue v;
ic_api.from_wire(CandidTypeValue{g, list, &v});

__int128_t sum{0};
for (const CandidValue *p = &v; !p->items.empty(); p = p->items[0].field(TAIL)) {
  __int128_t head{0};
  if (!p->items[0].field(HEAD)->n.to_i128(head) ||
      __builtin_add_overflow(sum, head, &sum))
    IC_API::trap("The sum does not fit in 128 bits");
}
```

`CandidTypeValue` works wherever another `CandidType` does: as an argument, a record field, a variant case, and in a `CandidTypeOptOf` or `CandidTypeVecOf`. For a content type alone, leave out the value: `CandidTypeOptOf(CandidTypeValue{g, list})`. Several `CandidTypeValue`s of one type share one type table entry.

A value that does not fit its type traps when you build the `CandidTypeValue`. Encoding has the same limits as decoding: values nest at most 128 deep, so a `List` like the one above holds at most 63 elements (see [limits](candid-compliance.md#limits)). The [compliance canister](https://github.com/icppWorld/icpp-pro/tree/main/test/canisters/canister_candid_compliance) has these as the methods `list` and `list_sum`.

### The type table

From 7.1.0rc2, the type table of a message is built once, when it is serialized, from the types of its arguments, as the Rust CDK builds it: the bytes are those of `didc encode`. Before, each `CandidType` registered its type table when it was built, in `CandidSerializeTypeTableRegistry`, and the bytes depended on the order in which objects were made.

`CandidSerializeTypeTableRegistry::clear()`, `get_T()` and `get_type_table_index()` are deprecated and do nothing; code that calls them still compiles. A message with a record, variant, opt or vec now has other bytes than with 7.1.0rc1, which decode to the same values: re-record a hash or a signature you keep over Candid bytes.

🚧 *This documentation section is currently under construction!* 🚧

---

## IC_API

When developing a C++ Smart Contract for the Internet Computer, you engage with the canister system API using the **IC_API**. Among other things, it facilitates:

- Verifying the identity of the caller
- Acquiring incoming data from the wire
- Dispatching data back to the wire
- Printing to the console, when deployed to the local network
- Getting the Internet Computer system time
- Trapping a canister to stop execution and return an error

The message data is organized in the Candid format, and the IC_API seamlessly aligns this with standard C++ data structures.

---

### ic0 system interface

The methods detailed in this section encapsulate the functionality of the [ic0 system interface](https://internetcomputer.org/docs/current/references/ic-interface-spec#system-api-imports). 

As a C++ developer, you can interact with the Internet Computer Interface seamlessly, without delving into its intricacies, thanks to the abstraction provided by icpp-pro's C++ interface methods.

---

#### debug_print

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: demo_debug_print\n"
  end="// docs end: demo_debug_print"
%}
}
```

The `debug_print` method is a utility function used to print debug messages during the local execution of your application. This is helpful for tracing and debugging your application's flow. The `debug_print` method accepts a C-style string (`const char *`) or a C++ string (`const std::string &`).

Note that the `debug_print` messages only appear during local development and testing. In a production environment on the IC mainnet, these messages are disregarded.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_debug_print.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_debug_print.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_debug_print.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_debug_print\n"
  end="// docs end: demo_debug_print"
%}
};
```

In this example, the `debug_print()` method is used to display a greeting message containing the caller's principal. The `demo_debug_print()` method retrieves the `CandidTypePrincipal` of the caller using the`get_caller()` method, then it creates a message and passes it to `debug_print()`.

The `demo.did` file describes the interface of the service in the Candid Interface Description Language. It declares one query function, `demo_debug_print`, accepting no arguments and returning no values.

---

#### IC_API constructor

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: ic_api\n"
  end="// docs end: ic_api"
%}
}
```

This constructor creates an `IC_API` instance and initializes the debug printing flag according to the `debug_print` parameter passed to it.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_ic_api.cpp):*

Here's an example of how to create an `IC_API` instance at the start of your public C++ method:

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_ic_api.cpp"%}
```
```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_ic_api.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_ic_api\n"
  end="// docs end: demo_ic_api"
%}
};
```

In this example, an `IC_API` object named `ic_api` is created with the `debug_print` flag set to `false`. If the `debug_print` attribute is toggled to `true`, it results in more detailed console outputs during local execution. However, this flag is disregarded when the application operates in a production environment on the IC mainnet.

The `demo_ic_api` canister method does not expect an argument, and does not return an argument. This is expressed by the empty argument lists for the `from_wire` & `to_wire` methods.

The `from_wire` method is not required, but recommended, because it will verify that the incoming message indeed has zero arguments, and if not, it will trap explicitly and reject the message.

The `to_wire` method is required to return the response. If omitted, the canister will will return `Error: Failed query call`, with message that the canister did not reply to the call.

The `demo.did` file describes the interface of the service in the Candid Interface Description Language. It declares one query function, `demo_ic_api`, accepting no arguments and returning no values.

---

#### get_caller

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: get_caller\n"
  end="// docs end: get_caller"
%}
}
```

This method returns the principal of the caller. The return type is `CandidTypePrincipal`.

In the Internet Computer, principals are unique identifiers. They are derived from a public key and are cryptographically secure. When a user (or another canister) calls a canister method, they sign the message with their private key. The Internet Computer  then uses the corresponding public key to verify the signature and thus the authenticity of the call.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_get_caller.cpp):*

Here is how to use `get_caller()` in your C++ method:

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_get_caller.cpp"%}
```
```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_get_caller.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_get_caller\n"
  end="// docs end: demo_get_caller"
%}
};
```

In this example, `get_caller()` is used to retrieve the `CandidTypePrincipal` representing the caller. This could be useful in methods where you need to identify or verify the caller.

The `demo.did` file describes the interface of the service in the Candid Interface Description Language. It declares one query function, `demo_get_caller`, accepting no arguments and returning a Candid `text` value.

---

#### get_canister_self

🚧 *This documentation section is currently under construction!* 🚧

Returns the principal (id) of the canister.

See QA [canister_1](https://github.com/icppWorld/icpp-pro/tree/main/test/canisters/canister_1) for an example.

---

#### get_canister_self_cycle_balance

🚧 *This documentation section is currently under construction!* 🚧

Returns the cycle balance of the canister.

See QA [canister_1](https://github.com/icppWorld/icpp-pro/tree/main/test/canisters/canister_1) for an example.

---

#### from_wire

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: from_wire\n"
  end="// docs end: from_wire"
%}
}
```

Receives data from the wire in Candid format, assuming either no arguments, a single argument of a `CandidType` object, or a `CandidArgs` object to receive multiple arguments.

C++ data structures are passed into the `CandidType` objects as pointers, and the `from_wire` will deserialize the Candid byte stream and map the values on them.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_from_wire.cpp):*

Here is how to use `from_wire()` in your C++ method:

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_from_wire.cpp"%}
```

```C++
{%include-markdown "../../icpp-demos/canisters/api_reference/src/demo_from_wire.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_from_wire\n"
  end="// docs end: demo_from_wire"
%}
};
```

In this example, `demo_from_wire()` is used to receive and process data in various scenarios - with no arguments, with one argument, and with multiple arguments.

The `demo_from_wire_no_arg()` function simply creates an `IC_API` instance, calls `from_wire()` without any arguments, and then calls `to_wire()`. This is a basic use case where no data is received or sent over the wire.

The `demo_from_wire_one_arg()` function, on the other hand, receives a single `CandidTypeText` object. The `from_wire()` function is called with this object, which then deserializes the incoming Candid byte stream and maps the value onto the `hobby` string. After creating a response message using the received hobby and the caller's principal, it calls `to_wire()` to send the response.

Lastly, the `demo_from_wire_multiple_args()` function handles a scenario where multiple arguments are received. It defines a `CandidArgs` object, appends the expected arguments to that, and calls `from_wire()` with this object. The function then constructs a response using the received hobby and the number of ICP earned from it, and calls `to_wire()` to send this response.

This demonstrates how `from_wire()` can be used effectively to receive and process data in a variety of use cases in your C++ methods.

The `demo.did` file describes the interface of the service in the Candid Interface Description Language. It declares the three query functions and specifies the Candid types each functions accepts as arguments and returns as values.

---

#### is_controller

🚧 *This documentation section is currently under construction!* 🚧

Returns true if the principal passed as argument is a controller of the canister.

See QA [canister_1](https://github.com/icppWorld/icpp-pro/tree/main/test/canisters/canister_1) for an example.

---

#### time

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: demo_time\n"
  end="// docs end: demo_time"
%}
}
```

The `time` method is used to retrieve the current system time from the Internet Computer. The time is returned as a `uint64_t` representing the number of nanoseconds since the Unix epoch (1970-01-01). The time, as observed by the canister, is guaranteed to be monotonically increasing, even across canister upgrades. Additionally, within a single invocation of one entry point, the time is constant.

Please note that due to the decentralized nature of the Internet Computer, the system times of different canisters are unrelated and there is no notion of a timezone. Hence, calls from one canister to another may appear to travel “backwards in time”.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_time.cpp):*

Here is how to use `time()` in your C++ method:

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_time.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_time.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_time\n"
  end="// docs end: demo_time"
%}
};
```

In this example, the `time()` method is used to retrieve the current system time in nanoseconds. The demo_time() method formats this time into a human-readable string and sends it back as a response to the caller.

The `demo.did` file describes the interface of the service in the Candid Interface Description Language. It declares one query function, `demo_time`, accepting no arguments and returning a Candid `text` value.

---

#### timers

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: set_timer\n"
  end="// docs end: set_timer"
%}

{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: cancel_all_timers\n"
  end="// docs end: cancel_all_timers"
%}
}
```

The Internet Computer exposes a single global timer per canister, settable via `ic0.global_timer_set` and dispatched into a `canister_global_timer` export. icpp-pro layers a multi-timer scheduler on top so canister code can register many one-shot and recurring callbacks, each identified by a non-zero `uint64_t` id.

`set_timer(delay_ns, cb)` registers a one-shot callback that fires once after `delay_ns` nanoseconds. `set_timer_recurring(period_ns, cb)` registers a recurring callback that fires every `period_ns` nanoseconds. Both return the registry id you can later pass to `cancel_timer(id)`, which returns `true` when an entry was actually removed and `false` if the id was unknown. `cancel_all_timers()` clears every registered entry and disarms the IC's global timer.

icpp-pro auto-exports a default `canister_global_timer` dispatcher (defined with `__attribute__((weak))`) that, on each IC firing, starts the callbacks of the due timers (at most 10, the rest in the next firing) and re-arms the global timer for the next-due callback. If you need custom dispatch logic, provide your own strong definition of `canister_global_timer` to override it — see the icpp-pro `canister_user_timer_override` test canister for the pattern.

**Each callback runs in its own message:** a call of the canister to itself, like in the Rust CDK and Motoko.

- **A callback that traps stops only itself.** Its own message is rolled back. A recurring timer fires again at its next period, a one-shot is dropped, and all other timers go on. Only when the canister began to stop in the meantime, a one-shot that trapped can fire once more after the restart. The trap message is in the canister's log.
- **Each callback has its own instruction limit** of 40B. Other messages can run between two callbacks that are due at the same time.
- **A recurring timer skips a period** while the call for its previous one is still open. That call ends when the callback returns, and for a callback that starts a coroutine that is at its first `co_await` that waits: guard a coroutine that can take longer than the period with a "busy" flag, see [Inter-canister calls](#inter-canister-calls).
- **It costs cycles.** On a 13-node subnet, a firing costs about 15M cycles plus the instructions of the callback, instead of about 5M without the call (computed from the IC's fees). For a timer that fires every second that is about 1.3T per day, for an hourly one about 0.0004T. Each open call also reserves about 42B cycles, of which most comes back.
- **When the call can't be made,** because the canister has too few cycles or its queue is full, the timer is kept and tried again: when the call of another timer is done, or else after 10 seconds. When the canister stops before the callback ran, a one-shot fires after the restart, at the earliest 10 seconds after it was refused.
- **An upgrade of a running canister is refused while a timer's call is open,** as for [every call in flight](#inter-canister-calls). Stop the canister first, or try again. If you write your own `canister_pre_upgrade`, construct an `IC_API ic_api(CanisterPreUpgrade{std::string(__func__)}, false);` in it: that runs the check. `IC_API::calls_in_flight()` does not count these calls.
- **After loading a canister snapshot,** upgrade the canister with its own wasm before you start it, and set the timers again in `canister_post_upgrade`. A snapshot of a running canister can hold a timer whose call was open: its response never comes, so that timer would not fire again. As any upgrade, this clears the heap: restored heap data survives only if your upgrade hooks save it.
- **Inside a callback,** `CanisterGlobalTimer` is still the entry point to construct an `IC_API` with. `get_caller()` returns the canister itself.
- **The wasm exports the method `__icpp_timer`,** which these calls run. It is not in your `.did`, and rejects every caller but the canister itself.

**For a timer that fires often, you can opt out** with `IC_API::TimerCallback::Inline`. The callback then runs in the `canister_global_timer` message itself, without the call and its cycles:

```C++
IC_API::set_timer_recurring(1'000'000'000, []() { ++g_ticks; },
                            IC_API::TimerCallback::Inline);
```

!!! warning "A trap in an inline callback stops all timers of the canister"
    The trap rolls back the whole message, also the part that arms the IC's global timer again, so **no** timer fires after it. A later `set_timer` does not repair that: the trapped timer is still due, and traps again. Use `Inline` only for a callback that can't trap, also not by running out of instructions. To recover, cancel that timer with `cancel_timer(id)`, or call `cancel_all_timers()` and set your timers again; an upgrade also clears them.

    Up to and including icpp-pro 7.5.0, this is how every timer works.

In a native build, the Mock IC does not fire timers: a test runs `mockIC.run_test("...", canister_global_timer, "4449444c0000", "")`, which also runs the callbacks. A callback that traps fails that test, so a test does not miss it, although on the IC the other timers go on; test an expected trap with `mockIC.run_trap_test`.

Timer state lives in canister memory only — it does **not** persist across upgrades. Re-register your timers in `canister_post_upgrade` if you need them to survive a redeploy. A due callback that has not run yet is skipped when another callback, or any other message, cancels its timer or calls `cancel_all_timers`.

The demo's timer setters are controller-only: each timer costs the canister cycles when it fires, so a public setter would let any caller drain them. The demo leaves its cancel and reset methods public; guard them too in a canister whose timers matter.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_timers.cpp):*

Here is how to use the multi-timer API in your C++ canister:

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_timers.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_timers.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_timers\n"
  end="// docs end: demo_timers"
%}
};
```

In this example, `demo_set_timer` registers a one-shot callback that increments a file-scope counter when it fires; `demo_set_timer_recurring` does the same for a recurring callback. The query methods `demo_get_one_shot_fires` and `demo_get_recurring_fires` expose those counters so a client can observe the IC firing the timers in real time. `demo_cancel_timer` cancels by id, `demo_cancel_all_timers` clears the registry, and `demo_reset_timer_counters` resets state so the demo is re-runnable without redeploying.

A typical interactive session, as a controller of the canister (e.g. the identity that deployed it): call `demo_set_timer(0)` to register a one-shot at delay 0, wait briefly for the IC to fire `canister_global_timer`, then call `demo_get_one_shot_fires` and observe the counter at `1`. Repeat with `demo_set_timer_recurring(1_000_000_000)` (period 1s) to see `demo_get_recurring_fires` increment over successive calls until you cancel it.

---

#### msg cycles

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: msg_cycles\n"
  end="// docs end: msg_cycles"
%}
}
```

These methods work with the 128-bit cycles attached to the current message. `get_msg_cycles_available` returns how many cycles the caller sent along; `accept_msg_cycles(max_amount)` moves up to `max_amount` of them into the canister's balance and returns the amount actually accepted (the minimum of `max_amount` and what is available); `get_msg_cycles_refunded` reports, inside a reply or reject callback, how many cycles came back from an inter-canister call.

Note that an ingress message from a user never carries cycles, so `get_msg_cycles_available` returns `0` there — cycles only arrive on canister-to-canister calls. The methods trap with a clear message when called from an entry point where the IC does not provide them (for example `get_msg_cycles_refunded` outside a reply/reject callback).

*Example:* see the [test canister](https://github.com/icppWorld/icpp-pro/blob/main/test/canisters/canister_1/src/test_cycles_certified.cpp) in icpp-pro, which exercises the full accept flow against the Mock IC.

---

#### burn_cycles

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: burn_cycles\n"
  end="// docs end: burn_cycles"
%}
}
```

`burn_cycles(amount)` burns up to `amount` cycles from the canister's own balance and returns the amount actually burned — never more than the balance allows without freezing the canister.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_cycles.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_cycles.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_cycles.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_cycles\n"
  end="// docs end: demo_cycles"
%}
};
```

---

#### liquid cycle balance

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: liquid_cycle_balance\n"
  end="// docs end: liquid_cycle_balance"
%}
}
```

`get_canister_liquid_cycle_balance` returns the portion of the cycle balance the canister can actually spend without dropping below its freezing threshold. It is always less than or equal to `get_canister_self_cycle_balance`, and is the number to check before attaching cycles to a call or burning them. See the `demo_cycles_balances` method in the [example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_cycles.cpp) above, which prints both balances side by side.

---

#### inspect_message

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: inspect_message\n"
  end="// docs end: inspect_message"
%}
}
```

The IC calls a canister's `canister_inspect_message` entry point for every ingress update call, before execution. Inside it, `get_msg_method_name` returns the name of the method being called, and `accept_message` accepts the message — an inspected message that is not accepted is refused, and `accept_message` traps when called twice.

icpp-pro deliberately does not export `canister_inspect_message` for you: exporting it turns on ingress filtering, which must be the canister author's explicit choice. To opt in, declare the hook yourself in your canister's header, exactly like any other entry point:

```C++
void canister_inspect_message()
    WASM_SYMBOL_EXPORTED("canister_inspect_message");
```

*Example:* the [canister_inspect test canister](https://github.com/icppWorld/icpp-pro/blob/main/test/canisters/canister_inspect/src/my_canister.cpp) in icpp-pro accepts only methods whose name starts with `allowed_` and refuses everything else.

---

#### certified data

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: certified_data\n"
  end="// docs end: certified_data"
%}
}
```

`set_certified_data` certifies up to 32 bytes — typically the hash of your application data — from an update-like entry point. In a later query call, `data_certificate_present` reports whether a certificate is available (it only is in non-replicated query calls), and `get_data_certificate` returns a certificate that clients can verify against the IC root key, proving the certified value was set by this canister on this subnet.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_certified_data.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_certified_data.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_certified_data.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_certified_data\n"
  end="// docs end: demo_certified_data"
%}
};
```

---

#### system introspection

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: canister_version\n"
  end="// docs end: canister_version"
%}

{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: canister_status\n"
  end="// docs end: canister_status"
%}

{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: in_replicated_execution\n"
  end="// docs end: in_replicated_execution"
%}

{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: performance_counter\n"
  end="// docs end: performance_counter"
%}

{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: stable_size\n"
  end="// docs end: stable_size"
%}

{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: subnet\n"
  end="// docs end: subnet"
%}

{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: root_key\n"
  end="// docs end: root_key"
%}
}
```

These methods tell a canister about itself and where it runs:

- `get_canister_version` is incremented by the IC on every code install, upgrade and settings change.
- `get_canister_status` is `Running`, `Stopping` or `Stopped`. In `canister_post_upgrade`, `Stopped` confirms that the canister was fully stopped before the upgrade, so no calls were in flight.
- `in_replicated_execution` is `false` in a query call and in `canister_inspect_message`, which run on a single node, and `true` everywhere else, including a query method that was called as an update.
- `performance_counter` returns the instructions executed so far in the current message, or with `CallContextInstructions` in the whole call context. Read it twice and subtract to profile a piece of code. One message may execute 40B instructions in the first message of an update, and 38B in a reply or reject callback, for example after `co_await ic_api.yield_fresh_budget()`: the IC reserves 5% of the limit for the cleanup callback. An instruction guard in a yield loop therefore needs a lower ceiling after a yield. The Mock IC cannot count wasm instructions: natively it returns an increasing nanosecond count, which still works for comparing two readings. A native test of code that sizes its work by instructions can feed its own counter with `mockIC.set_performance_counter([](uint32_t type) -> uint64_t { ... })`, and turn it off again with `mockIC.clear_performance_counter()`.
- `get_stable_size` returns the size of all of stable memory in 64 KiB pages, through `ic0.stable64_size`, so it also works above 4 GiB, where the 32-bit `ic0.stable_size` traps. Most of it is usually the space the file system reserved for its files: its memory manager reserves room in large steps, starting at about 64 MiB even with no files, and never gives it back when files are deleted. Pages that code grows directly with `ic0_stable_grow` count too. Natively the files live on the host, and the size is 0 unless a test sets it with `mockIC.set_stable_size(pages)`.
- `get_subnet_self` and `get_subnet_node_count` identify the subnet and its size.
- `get_root_key` returns the IC root public key, 133 bytes on mainnet, to verify certificates against.

`get_root_key` is not available in a query call, nor in `canister_inspect_message`, and none of the methods except `in_replicated_execution`, `performance_counter` and `get_stable_size` are available in `canister_start`. Each traps with a clear message in an entry point where the IC does not provide it, and the Mock IC refuses the underlying ic0 call in the same places.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_introspection.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_introspection.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_introspection.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_introspection\n"
  end="// docs end: demo_introspection"
%}
};
```

---

#### caller info

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: caller_info\n"
  end="// docs end: caller_info"
%}
}
```

A user can sign in with a canister signature: a signature issued by a canister, such as an identity provider, rather than by a key the user holds. For such a caller, the IC passes along extra information about the caller, and `get_caller_info_data` returns it, while `get_caller_info_signer` returns the canister that issued the signature. For every other caller, including another canister, the data is empty and there is no signer.

Both methods are available in update, query, reply & reject callbacks, cleanup and `canister_inspect_message`.

*Example:* `demo_introspection_query` in the [system introspection](#system-introspection) example above.

---

#### environment variables

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: env_var\n"
  end="// docs end: env_var"
%}
}
```

A canister can have environment variables, set with its canister settings. In `icp.yaml`, you set them under `settings.environment_variables`:

```yaml
canisters:
  - name: demo
    settings:
      environment_variables:
        GREETING: "Hello from icp.yaml"
```

`icp deploy` applies them, and also sets a `PUBLIC_CANISTER_ID:<name>` variable for each canister of the project. To change one without a redeploy, use `icp canister settings update <name> --add-environment-variable KEY=VALUE`; the next message sees the new value.

- `get_env_vars` returns all of them, sorted by name.
- `get_env_var` returns the value of one, or no value when it is not set.

In a wasm build, `getenv()` reads the same variables, so C and C++ code that is configured through the environment works unchanged. Two things to know:

- In a static constructor, which runs while the canister module is instantiated, before any entry point, the environment is empty and `getenv()` returns `NULL`. Read environment variables in an entry point instead, such as `canister_init`.
- The environment is rebuilt for every message, so a change made with `setenv()` lasts for the current message only.
- A string that `getenv()` returned for a variable of the canister's settings stays valid for the canister's lifetime, also across a `co_await` and in a `static`: it keeps the value it had when you read it. Read it again to see a change made with `icp canister settings update`. A value you set yourself with `setenv()` follows the C rules: it is valid until you change it.

In a native build, `getenv()` reads the environment of your shell. `IC_API::get_env_vars` and `IC_API::get_env_var` read the Mock IC's variables, which you set with `mockIC.set_env_var(name, value)`.

The methods are available in every entry point except `canister_start`.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_env_vars.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_env_vars.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_env_vars.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_env_vars\n"
  end="// docs end: demo_env_vars"
%}
};
```

---

#### cycle costs

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: cost\n"
  end="// docs end: cost"
%}
}
```

The IC changes its fees over time, and they depend on the size of the subnet. These methods return what an operation costs right now, on the subnet the canister runs on, so the canister can attach or reserve enough cycles instead of hardcoding a fee.

- `cost_call` is what the canister needs above its freezing threshold to make an inter-canister call: the base fee, a fee per byte of method name and argument, and reservations for the largest possible response and its callback. The reservations are partly refunded, so the call can cost less than this, never more.
- `cost_create_canister` is the fee of `create_canister` on the same subnet.
- `cost_http_request` is the fee of an HTTPS outcall. Pass the summed byte length of the url, the headers (keys and values), the body and the transform (method name and context), and the `max_response_bytes` of the request, or 2,000,000 when you don't set it.
- `cost_http_request_v2` is the fee of an HTTPS outcall under pay-as-you-go pricing (`pricing_version = 2` of the request), from the resources it uses: the request size, the round-trip time, the raw and transformed response sizes, the instructions of the transform, and how it is replicated: on all nodes of the subnet, on one node (`NonReplicated`), or on a chosen number of nodes (`Flexible`).
- `cost_sign_with_ecdsa`, `cost_sign_with_schnorr` and `cost_vetkd_derive_key` are the fees of a threshold signature or a vetKD key derivation with a key name, such as `key_1` or `test_key_1`. When the curve or algorithm is not known, `error` is `InvalidCurveOrAlgorithm`; when the key name is not known for it, `error` is `InvalidKeyName`. `cycles` is then 0.

The methods are available in every entry point, including `canister_start`. In a native build, the Mock IC returns the fees of a 13-node application subnet, as the local replica reports them, and knows the key names `key_1`, `test_key_1` and `dfx_test_key`.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_cost.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_cost.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_cost.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_cost\n"
  end="// docs end: demo_cost"
%}
};
```

---

#### inter-canister calls

*Declaration:*

```C++
// ic_async.h
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_async.h"
  start="// docs start: ic_async\n"
  end="// docs end: ic_async"
%}
```

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: calls_in_flight\n"
  end="// docs end: calls_in_flight"
%}

{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: yield_fresh_budget\n"
  end="// docs end: yield_fresh_budget"
%}
}
```

A canister calls a method of another canister, or of itself, with `co_await` on an `IC_Call`. This uses C++20 coroutines, which icpp-pro builds with by default; the call API is not available in a canister built as C++17.

An update method that makes calls is a coroutine returning `IC_Async`, started from the exported method, which must stay a plain `void` function:

```C++
IC_Async my_method_async() {
  IC_API ic_api(CanisterUpdate{"my_method"}, false);
  ...
  IC_CallResult<IC_CallReply> result =
      co_await IC_Call::bounded_wait(callee, "greet").with_arg(CandidTypeText{"C++"});
  ...
  ic_api.to_wire(...); // the reply to the caller of my_method
}
void my_method() { my_method_async(); }
```

The exported method must drop the `IC_Async` right away, as `my_method()` does, and never keep it in a variable or a container. In a native build, a trap before the coroutine first suspends on a call or a yield is raised only when the `IC_Async` is destroyed. If the method keeps it, that trap comes late, in the call of another method, or never, so a native test can pass while the canister traps on the IC. When a response for another call finds such a trap, the run aborts with "Mock IC: a trap of an IC_Async that was not dropped at once: ...".

!!! warning "An `unbounded_wait` call can block upgrades"
    While an `unbounded_wait` call is in flight, the canister can't be stopped, so it can't be upgraded. If the callee never responds, the canister stays stuck: the only way out under your control is `uninstall_code`, which wipes all its data, including its files. Use `bounded_wait` for any callee you don't control: it always ends within its timeout. Keep `unbounded_wait` for callees you trust, such as the management canister or your own canisters.

    Every call of `unbounded_wait` gives a compiler warning. For a callee you trust, acknowledge it at that call, with `IC_TrustedCallee{}` as a third argument: `IC_Call::unbounded_wait(callee, method, IC_TrustedCallee{})`. That call then compiles without the warning, while every other `unbounded_wait` keeps it, including one added later to a callee nobody checked. To turn the warning off for every call, add `"-DICPP_ALLOW_UNBOUNDED_WAIT"` to `cpp_compile_flags` in both the `[build-wasm]` and `[build-native]` sections of `icpp.toml`.

How it works:

- **The code after a `co_await` runs in a new message**: the reply or reject callback of the call, with a limit of 38B instructions. Each `co_await` is a commit point. If the code after it traps, only what happened after the `co_await` is rolled back, and the coroutine is freed by the cleanup callback.
- **State set before a commit point stays.** A flag such as `busy[key] = true`, set before a `co_await`, is not rolled back when the code after that `co_await` traps, and the code that would clear it never finishes. Clear it in the destructor of a local object (an RAII guard): the cleanup callback destroys the coroutine, which runs the destructors of its parameters and of the locals that were in scope at the `co_await`, and the changes they make to the canister's state are kept.
    - Create the guard in the outermost scope of the coroutine, before the `co_await`, and only once the coroutine has found the flag clear and set it. A guard created before that check would clear the flag of another call when this one returns because the key is busy.
    - Let the destructor only change the canister's state. After a trap it runs in the cleanup callback, which can't make calls or reply, and if it traps there, its changes are rolled back and the flag stays set.
    - The guard holds the flag until the coroutine ends. If the flag must also expire when a cleanup fails or a callee never responds, give it a time-to-live as well: store when it started, treat it as expired after a while, and let the guard clear only the entry its own call made. Once the entry expires, a second call can run while the first may still get its response and continue: use a time-to-live only where that is safe, so not to guard a transfer of funds.
    - A native build does not show every mistake in a guard. There, the destructors of the locals of the coroutine that trapped run while the trap unwinds, still in the reply or reject callback. The Mock IC therefore does not refuse a call or a reply made in them, and it does not roll back what the code after the `co_await` changed before the trap. A trap in a destructor ends the whole native run.
- **The reply goes to the original caller.** `ic_api.to_wire()` after a `co_await` replies to the call of `my_method`, and `ic_api.get_caller()` is still its caller.
- **Arguments.** `with_arg(CandidType)` sends one argument, `with_args(CandidArgs)` several, and `with_raw_args(bytes)` sends bytes that are already Candid encoded. Without any of them, the call sends no arguments: `()`.
- **Every result must be checked.** `IC_CallResult` holds the reply or an `IC_CallError`. Test it with `has_value()` or `if (result)`. `value()`, `->` and `*` trap on an error; `error()` traps when the call succeeded.
- **Why a call failed.** `IC_CallError::kind` is one of:
    - `CallRejected`: the callee or the IC rejected the call. `reject_code` (an `IC_RejectCode`: `SysFatal`, `SysTransient`, `DestinationInvalid`, `CanisterReject`, `CanisterError` or `SysUnknown`), `reject_message` and `cycles_refunded` say more.
    - `CallPerformFailed`: the call was not performed, because ic0.call_perform returned `perform_code`.
    - `InsufficientLiquidCycleBalance`: the call was not performed, because the liquid cycle balance (`available`) can't pay for it (`required`, from `IC_API::cost_call` plus the cycles sent along).
    - `CanisterStopping`: only from `yield_fresh_budget`, see below.

    `to_string()` describes the error. `is_clean_reject()` is true when the callee did not run the call (`SysFatal`, `SysTransient` or `DestinationInvalid`), so a retry can't run it twice. `is_immediately_retryable()` is true for `SysTransient` and `SysUnknown`, where a retry may succeed right away; after `SysUnknown` the callee may already have run the call.

- **Bounded or unbounded wait.** A `bounded_wait` call is a best-effort call: the IC rejects it with `SysUnknown` when no response arrived within the timeout (default and maximum 300 s). Shorten it with `.change_timeout(seconds)`; a timeout of 0 is valid, and almost always ends in `SysUnknown`. The callee sees the deadline with `ic_api.get_msg_deadline()`. An `unbounded_wait` call always gets its response, however long it takes. Both have the same size limits: the method name and the argument together up to 2 MiB to a canister on another subnet, and up to 10 MiB on the same subnet; a reply of up to 2 MiB, or 3 MiB from a query that does not run replicated, as in a composite query. When a subnet runs short of memory for best-effort messages, it drops the largest first, so a large `bounded_wait` call is the more likely to end in `SysUnknown`. The [ICRC-1 client](#icrc-1-client) example retries a transfer after `SysUnknown` without the risk of transferring twice.
- **Cycles.** `with_cycles` sends cycles along; what the callee does not accept comes back as `cycles_refunded`.
- **No response.** `oneway()` performs the call without `co_await`, and without waiting for or receiving a response. Its `IC_CallResult<void>` only says whether the call was performed. It can also be used in a method that is not a coroutine.
- **A fresh instruction limit.** `co_await ic_api.yield_fresh_budget()` calls the canister itself, and continues in the callback: a new message, with a fresh instruction limit of 38B, and all local variables intact. A computation that does not fit in one message can yield between chunks, and reply once at the end. Its result tells the loop what to do:
    - success: you are in a new message, with a fresh instruction limit. Any other reject of the self-call, such as `SysUnknown` or `SysTransient`, is also a success, because the callback is a new message too.
    - `CanisterStopping`: the canister is stopping, for example for an upgrade. Reply now with what you have, and do no further heavy work: the limit may not be fresh, because a canister that is already stopping does not call itself and continues in the same message. Without this, every stop or upgrade would wait for the loop to end.
    - any other error: the call was not performed, and no new message started.

    For example:

        IC_CallResult<void> r = co_await ic_api.yield_fresh_budget();
        if (!r) {
          ic_api.to_wire(...); // the partial result
          co_return;
        }

- **Upgrades.** The callbacks of calls in flight would run against the new code, with the heap of the old version gone. A canister that makes calls therefore refuses to upgrade while calls are in flight, unless it is stopped: `canister_pre_upgrade` traps, also while the canister is still stopping. `icp canister install --mode upgrade` stops the canister first, which waits until all calls returned, so it upgrades safely. Stop the canister yourself (`icp canister stop`) when you upgrade another way. A canister that defines its own `canister_pre_upgrade` gets the same check from its `IC_API(CanisterPreUpgrade{...})`.

What a call can do:

- **Several calls, one after the other.** A coroutine can `co_await` as many calls as it needs, in loops and branches, each one waiting for the previous to finish.
- **A chain of calls.** The method a call runs can be a coroutine too, and make its own calls before it replies: A calls B, B calls C, C replies to B, and B replies to A.
- **A call back into the caller.** A callee can call the canister that is waiting for it (A calls B, B calls A), or a canister can call itself. A runs the new call as a separate message, while its first call is still waiting.

**A coroutine that awaits another coroutine.** A coroutine returning `IC_Task<T>` can be awaited, and gives its result:

```C++
IC_Task<IC_CallResult<std::string>> greet_task(CandidTypePrincipal callee, std::string name) {
  IC_CallResult<IC_CallReply> r =
      co_await IC_Call::bounded_wait(callee, "greet").with_arg(CandidTypeText{name});
  if (!r) co_return r.error();
  std::string greeting;
  r->decode(CandidTypeText{&greeting});
  co_return greeting;
}

IC_Async my_method_async() {
  IC_API ic_api(CanisterUpdate{"my_method"}, false);
  ...
  IC_CallResult<std::string> greeting = co_await greet_task(callee, "C++");
  ...
}
```

- **A task is not a call.** An `IC_Call` is a message to a canister: `co_await` on it sends the message, and the code after it runs in a new message, the callback of the call. An `IC_Task` is code of your own canister: `co_await` on it sends nothing, and runs the task in the same message, as a function call would, until the task awaits a call. The whole chain then waits for that response. When the task does `co_return`, the coroutine awaiting it continues right away, in the same message.
- **Three roles.** The `IC_Async` coroutine is the root: the exported method starts it, and it owns the `IC_API`. An `IC_Task<T>` is a step of it that you await for a result. An `IC_Call` is the only one that reaches another canister.
- A task starts when it is awaited, and the awaiting coroutine continues when the task finishes. A task that is never awaited never runs. A task can be awaited once: a second `co_await` on it traps. A task can await other tasks, any number of levels deep.
- Only the coroutine started from the exported method constructs the `IC_API`. A task gets what it needs as arguments: pass them by value, because the task runs across messages.
- If the code after a `co_await` traps, in a task or in the coroutine awaiting it, the cleanup frees every coroutine of the chain.

**Several calls in flight at once.** `IC_CallAll` performs its calls in the same message, and the `co_await` continues once every response arrived, with the results in the order of the calls:

```C++
std::vector<IC_CallResult<IC_CallReply>> results = co_await IC_CallAll({
    IC_Call::bounded_wait(ledger, "icrc1_balance_of").with_arg(account),
    IC_Call::bounded_wait(other, "get_price"),
});
```

- Every result is checked on its own: one call can be rejected while the others succeed. A call that can't be performed gets its error right away, and the others still go ahead.
- Each response arrives as its own message, and the coroutine continues in the message of the last one.
- A coroutine has one `co_await` in flight at a time: to wait for several calls, put them in one `IC_CallAll`.

Calls are available in update methods, composite queries, their callbacks, heartbeat and timers; not in a plain query (see [composite queries](#composite-queries)). In a native build, the Mock IC delivers the calls after the method returns: a call to the canister itself runs the method registered with `mockIC.register_method(name, fn)`, and the response of another canister is set with `mockIC.expect_call(callee, method, MockIC::MockResponse::reply(hex))`, `reject(code, message)` or `timeout()`. After `mockIC.set_canister_status(MOCKIC_CANISTER_STATUS_STOPPING)`, the Mock IC rejects every call to the canister itself, like the IC, and still delivers the responses of calls in flight. A trap after a `co_await` counts as a trap, like one before it, also when another coroutine of the same call replies later: it fails `mockIC.run_test`, and passes `mockIC.run_trap_test`. As on the IC, the calls that the trapped message made are not delivered, and the reply or reject it sent does not count. Also as on the IC, a call is answered once: a second reply or reject traps, and so does reply data appended after one. `mockIC.drain()` and `drain_one()` trap inside a message: the IC delivers nothing before the message ends.

To test calls that interleave, turn off the automatic delivery with `mockIC.set_auto_drain(false)`, start each call with `MockIC::CallHandle h = mockIC.start_call(name, fn, candid_in, caller)`, and deliver the queued calls and responses with `mockIC.drain()`, or one at a time with `mockIC.drain_one()`. Then `mockIC.call_done(h)`, `was_rejected(h)`, `reply_hex(h)` and `reject_message(h)` tell how each call ended. Between two `drain_one()` steps, a test can change the mock state, for example the canister status.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_calls.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_calls.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_calls.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_calls\n"
  end="// docs end: demo_calls"
%}
};
```

---

#### composite queries

A composite query is a query that calls other queries: query and composite query methods of canisters on the same subnet, including the canister itself. It is free and fast like any query, and nothing it does is kept.

```C++
// my_canister.h
void my_query() WASM_SYMBOL_EXPORTED("canister_composite_query my_query");
```

```C++
// my_canister.did
"my_query" : (principal, text) -> (text) composite_query;
```

```C++
IC_Async my_query_async() {
  IC_API ic_api(CanisterCompositeQuery{"my_query"}, false);
  ...
  IC_CallResult<IC_CallReply> r =
      co_await IC_Call::bounded_wait(callee, "greet_q").with_arg(CandidTypeText{name});
  ...
  ic_api.to_wire(...);
}
void my_query() { my_query_async(); }
```

It works like an update method that makes calls (`IC_Call`, `IC_CallAll`, `IC_Task`, the reply after the `co_await`), with the rules of a query:

- **Only query and composite query methods** can be called, only on the same subnet. A call to an update method is rejected, and an update method can't call a composite query.
- **No cycles:** a call can't send cycles along (`with_cycles` traps), and the IC never counts the calls in flight: they can't block an upgrade.
- **No timers or certified data,** in the composite query nor in the callbacks of its calls. Only the top-level query sees the data certificate (`data_certificate_present()` is false in a callback).
- **Limits of the IC:** a call graph at most 6 calls deep, 5 billion instructions for the whole call graph (plus 50 million per call), and 10 seconds.
- **State changes are discarded** when the query ends, also those made before a `co_await`. The Mock IC keeps them, so a native test should not rely on the discard.

In a native build, register a query or composite query method of the canister with its kind, so the Mock IC applies the same rules: `mockIC.register_method("greet_q", greet_q, MockIC::MethodKind::Query)`.

---

#### management canister

*Declaration:*

```C++
// ic_management.h
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_management.h"
  start="// docs start: ic_management\n"
  end="// docs end: ic_management"
%}
```

The management canister (`aaaaa-aa`) is the IC's system API: it does what a canister can't do with its own code, such as creating canisters, giving secure randomness, signing with threshold keys, and calling the internet. You could call it with a plain [`IC_Call`](#inter-canister-calls), but its arguments are nested Candid, and most of its methods must be paid for. `IC_Management` has a helper per method, named as in the IC's interface: it encodes the argument, attaches exactly the cycles the call costs, picks the right kind of wait, and decodes the reply.

| Helper                                       | What it does                                                                                                                       | What it is for                                                                                          | Cost & wait                                       |
|----------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|---------------------------------------------------|
| `raw_rand`                                   | 32 random bytes from the IC's random beacon, which no node can predict or bias                                                     | Lotteries, random ids, nonces, seeding a PRNG. Execution is deterministic, so this is the only source of secure randomness | free, bounded wait                                |
| `seed_wasi_random`                           | Seeds the generator behind the C and C++ randomness APIs: `getentropy`, `std::random_device`, `arc4random`, and crypto libraries seeded from them, with `raw_rand` | Call it before using those for anything secret: until then they start from a constant seed at every install and upgrade, so their output is predictable | free, bounded wait                                |
| `create_canister`                            | Creates an empty canister, controlled by this canister unless `settings` say otherwise. It starts with `extra_cycles`             | A factory, e.g. a canister per user, or scaling out storage                                             | `cost_create_canister` + `extra_cycles`, guaranteed response |
| `canister_status`                            | The status of a canister: running, stopping or stopped, its cycles, reserved cycles and the cycles it burns per day while idle, its memory (with `memory_metrics`), its module hash, its version, its query stats, and all its settings. A canister may read its own status, that of a canister it controls, and others when their `status_visibility` allows it | Cycles monitoring and top-ups, an admin panel, checking which code a canister runs                      | free, bounded wait                                |
| `update_settings`                            | Changes the settings of a canister this canister controls: controllers, allocations, freezing threshold, limits, the visibility of its logs, snapshots and status, and its environment variables. Only the fields that are set change | Adding a controller, making logs public, raising a memory limit, setting environment variables          | free, bounded wait                                |
| `start_canister` / `stop_canister` / `delete_canister` | Starts or stops a canister this canister controls, or deletes it once it is stopped (its remaining cycles are lost). A stop waits for its calls in flight | Managing child canisters: pausing one, retiring one                                                      | free, bounded wait                                |
| `deposit_cycles`                             | Moves cycles from this canister to any canister                                                                                    | Topping up a child, or any canister                                                                      | the cycles deposited, guaranteed response          |
| `install_code`                               | Installs a wasm module, raw or gzip-compressed, into a canister this canister controls: `IC_InstallMode` `Install`, `Reinstall` (the state is cleared) or `Upgrade` (the state is kept; with `skip_pre_upgrade` and `wasm_memory_persistence`), with the init or post_upgrade argument | A factory that installs the code of the canisters it creates, or upgrades them                          | free, bounded wait                                |
| `upload_chunk` / `stored_chunks` / `clear_chunk_store` / `install_chunked_code` | The chunk store of a canister: upload a module of more than about 2 MiB in chunks of at most 1 MiB (each returns its sha256), list and clear them, and install from them, also from the store of another canister on the same subnet | Installing a module larger than one message, e.g. a canister with large data built in                   | free, bounded wait                                |
| `uninstall_code`                             | Removes the code and the state of a canister this canister controls                                                                | Retiring a canister's code, keeping its id and cycles                                                    | free, bounded wait                                |
| `canister_metadata`                          | The custom section `icp:public <name>` of any canister's module, or `icp:private <name>` of a canister this canister controls     | Reading the Candid interface (`candid:service`) or other metadata of a canister                           | free, bounded wait                                |
| `canister_info`                              | The public information of any canister: its controllers, its module hash, and its most recent changes (`num_requested_changes`, at most 20): creations, code deployments and uninstalls, snapshot loads, controller and settings changes, renames | Checking which code a canister runs and who changed it, e.g. before trusting it                          | free, bounded wait                                |
| `take_canister_snapshot` / `load_canister_snapshot` / `list_canister_snapshots` / `delete_canister_snapshot` | Snapshots of a canister this canister controls: take one of a stopped canister (optionally replacing an earlier one, and uninstalling the code once it is taken), load one back, list and delete them | Backups before an upgrade, and rolling back a failed one                                                  | free, bounded wait                                |
| `read_canister_snapshot_metadata` / `read_canister_snapshot_data` / `upload_canister_snapshot_metadata` / `upload_canister_snapshot_data` | Download a snapshot (its metadata: sizes, wasm globals, chunk store, certified data, timer; then its module, wasm memory, stable memory and chunks, in parts of at most about 2 MiB), and upload one: the metadata first, which gives the new snapshot's id, then the data | Moving a canister's state: archiving a snapshot outside the IC, or restoring it into another canister   | free, bounded wait                                |
| `fetch_canister_logs`                        | The log of a canister (the lines of `ic0.debug_print`, and traps), oldest first, optionally filtered by index or by timestamp. A reply is limited in size: without a filter it keeps the newest records and drops the oldest; with a filter it keeps the oldest matching records and drops the newest, so page forward from the last index received. Of a canister this canister controls, or one whose `log_visibility` allows it | Monitoring child canisters, collecting their errors                                                      | free, bounded wait                                |
| `canister_metrics`                           | The cycles a canister this canister controls has consumed, by kind (the fields of `IC_CyclesConsumed`): `memory`, `compute_allocation`, `ingress_induction`, `instructions`, `request_and_response_transmission`, `uninstall`, `canister_creation`, `http_outcalls` and `burned_cycles` | Cost accounting per canister, e.g. per user canister                                                     | free, bounded wait                                |
| `subnet_info` / `subnet_metrics` / `node_metrics_history` | A subnet's replica version and registry version; its metrics (block height, canisters, state size, cycles consumed, transactions, instructions); and the block metrics of its nodes: running totals of the blocks each node proposed and failed to propose, at most one sample per UTC day and at most 60. A node whose totals did not change between two samples is left out from then on, and starts again at 0 if it returns. The latter two are experimental in the IC. The subnet of this canister is `IC_API::get_subnet_self()` | Dashboards of a subnet, and node rewards                                                                  | free, bounded wait                                |
| `ecdsa_public_key` / `sign_with_ecdsa`       | The public key, and a signature of a 32-byte hash, with a threshold secp256k1 or secp256r1 key. The private key is spread over the nodes of a signing subnet, and never exists in one place | A Bitcoin or Ethereum address that the canister controls, and signing its transactions                  | public key: free, bounded wait<br>signature: `cost_sign_with_ecdsa`, guaranteed response |
| `schnorr_public_key` / `sign_with_schnorr`   | The same with a threshold Schnorr key: bip340secp256k1 (optionally with a BIP341 tweak) or ed25519                                 | Bitcoin Taproot, and ed25519 chains such as Solana                                                      | public key: free, bounded wait<br>signature: `cost_sign_with_schnorr`, guaranteed response |
| `vetkd_public_key` / `vetkd_derive_key`      | vetKeys: derives a secret key for an `input`, encrypted to the client's transport public key, so no node sees it                  | End-to-end encryption, with the canister deciding who gets which key: encrypted notes or messages, a key per user | public key: free, bounded wait<br>key: `cost_vetkd_derive_key`, guaranteed response |
| `http_request`                               | An HTTPS request to a server on the internet (see [HTTPS outcalls](#https-outcalls)). With `pricing_version = 2`, pay-as-you-go: the most it can cost is attached, and what it does not use is refunded | Price feeds, external APIs, webhooks                                                                    | `cost_http_request` (v1) or the worst case of `cost_http_request_v2` (v2), guaranteed response |
| `flexible_http_request`                      | An HTTPS request sent by `total_requests` nodes (`replication`), which returns between `min_responses` and `max_responses` of their responses; when fewer than `min_responses` arrive, the reply is an error with the details of each node, not a reject | Comparing the responses of several nodes in the canister, e.g. for an API whose responses differ        | the worst case of `cost_http_request_v2` (or the `cycles` given), refunded as unused, guaranteed response |
| `provisional_create_canister_with_cycles` / `provisional_top_up_canister` | On a local network only: creates a canister with `amount` cycles (optionally with a `specified_id`), and tops up any canister. The cycles are created, not paid for | Tests and local development                                                                             | free, bounded wait                                |

Each helper is an [`IC_Task`](#inter-canister-calls), awaited from a coroutine:

```C++
IC_Async my_method_async() {
  IC_API ic_api(CanisterUpdate{"my_method"}, false);
  ...
  IC_CallResult<IC_Blob> random = co_await IC_Management::raw_rand();

  IC_EcdsaKeyId key{IC_API::EcdsaCurve::Secp256k1, "test_key_1"};
  IC_CallResult<IC_Blob> signature =
      co_await IC_Management::sign_with_ecdsa(message_hash, {}, key);
  ...
}
```

- **Seed the C and C++ randomness APIs before you rely on them.** In a canister, `getentropy`, `std::random_device` and `arc4random` draw from a generator that starts from the same constant seed at every install and upgrade. Seed it with `co_await IC_Management::seed_wasi_random()`, e.g. from a zero-delay timer set in `canister_init` and `canister_post_upgrade`:
    - Check its result: the call can fail, and then the generator is not seeded. Retry it.
    - Other messages can run before the seed arrives. Keep a flag that is set when the seed succeeded, and refuse to make keys, tokens or nonces until it is set. Keep the flag in the heap, not in stable memory: an upgrade resets the generator to the constant seed, so the flag must start unset again.
    - Make secrets in update calls, and let nothing made with the generator leave a query: not its output, nor e.g. a signature with a random nonce. A query discards its changes, so every query draws the same bytes as the next update.
    - Loading a canister snapshot restores the heap, with the generator, the flag and any generator seeded from it, and runs no hook. Load a snapshot into a stopped canister, and upgrade it with its own wasm before you start it again, so its heap starts fresh and `canister_post_upgrade` seeds again. As any upgrade, it keeps stable memory and clears the heap: restored heap data survives only if the upgrade hooks save it.
    - Seed before anything draws from them. A generator that already drew, such as `arc4random`'s or a crypto library's, may keep the state it derived from the constant seed.

    Seeding makes what the generator draws unpredictable, not private: the nodes of the subnet can read the canister's memory. For keys that must stay secret, use the threshold keys in the table above instead: `sign_with_ecdsa`, `sign_with_schnorr` or `vetkd_derive_key`.

    In a native build these APIs use the host's randomness, and `seed_wasi_random` changes nothing.

- **The cycles are attached for you,** from the [cycle cost](#cycle-costs) functions: `cost_create_canister`, `cost_sign_with_ecdsa`, `cost_sign_with_schnorr`, `cost_vetkd_derive_key`, `cost_http_request`, and `cost_http_request_v2` (for `flexible_http_request`, and for `http_request` with `pricing_version` 2).
- **A field the IC added recently may be absent** in the reply of an older replica, or of a mock reply written for an earlier version: it then stays at its default (0, `false`, empty, `IC_Visibility::Kind::Controllers`). For example `IC_CanisterStatus::memory_metrics`, `query_stats`, `version` and most of `settings`.
- **A kind of change in `canister_info` that icpp-pro does not know** traps: the IC adds kinds over time, and icpp-pro adds them in its next release. `IC_ChangeDetails` already has the replica's `SettingsChange` and `RenameCanister`.
- **A bounded-wait call that times out** (`IC_RejectCode::SysUnknown`) may still have happened: after a state-changing helper such as `update_settings` or `stop_canister`, check with `canister_status`.
- **Set the timeout of a bounded-wait call** with `IC_Management::with_timeout(seconds, call)`. Without it the timeout is 300 s, which is also the maximum. A timeout of 0 almost always ends in `SysUnknown`, which lets you test on a real network how your code handles a lost answer. It is for the helpers of `IC_Management`; on one that attaches cycles it traps, because that call has no timeout:

        IC_CallResult<IC_CanisterStatus> r = co_await IC_Management::with_timeout(
            10, IC_Management::canister_status(canister_id));

- **A call that attaches cycles makes a guaranteed-response call,** like in the Rust CDK: with a bounded-wait call, the cycles could be lost on a timeout. It does not give the `unbounded_wait` warning. The other helpers make bounded-wait calls.
- **An upgrade waits for these calls to return, usually seconds.** Like any call in flight, they keep the canister from stopping. An unknown callee can hold a call open for as long as it likes, and so block an upgrade forever. The management canister is part of the IC: it works through each request, and replies or rejects. An HTTPS outcall gets its response, or a timeout error, within 60 seconds. A signing or vetKD request is rejected right away when the queue for its key is full, and a subnet can set an expiry, after which a request still waiting is rejected (`SysTransient`, "Chain key request expired").
- **The threshold keys** are named `key_1` (mainnet), `test_key_1` (mainnet and a local network) and `dfx_test_key` (a local network). For a key name that is not known, the helper does not make the call: the error is `IC_CallError::Kind::SignCostFailed`.
- **A new canister starts with `extra_cycles`,** attached on top of the cost of its creation. It needs some to allocate memory: with none, the IC rejects the creation.
- **In a native build,** the Mock IC answers the management canister itself: with deterministic bytes of the right length for `raw_rand`, `create_canister`, the public keys, the signatures and the vetKD keys, and with an empty reply for `update_settings`, `start_canister`, `stop_canister`, `delete_canister`, `deposit_cycles`, `install_code`, `install_chunked_code`, `uninstall_code`, `clear_chunk_store`, `load_canister_snapshot`, `delete_canister_snapshot`, `upload_canister_snapshot_data` and `provisional_top_up_canister`, and with a new canister id for `provisional_create_canister_with_cycles`. Set the response of an HTTPS outcall with `mockIC.expect_call("aaaaa-aa", "http_request", ...)` (or `"flexible_http_request"`, which has no default reply), and that of `canister_status` with `mockIC.expect_call("aaaaa-aa", "canister_status", ...)`; an `expect_call` also replaces a default reply, e.g. with a reject. After a test, `mockIC.last_call_arg_hex("aaaaa-aa", "<method>")`, `mockIC.last_call_cycles(...)` and `mockIC.last_call_timeout(...)` give the argument, the cycles and the timeout that a helper sent.

`demo_sign` is controller-only: it attaches cycles to the signing request, so a public method would let any caller spend the canister's cycles.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_management.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_management.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_management.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_management\n"
  end="// docs end: demo_management"
%}
};
```

##### Creating a canister on another subnet

`IC_Management::create_canister` always creates the new canister on the subnet of the canister that calls it, and `install_code` installs into a canister that already exists, wherever it is. To create a canister on a subnet of your choice, call `create_canister` of the cycles minting canister (CMC, `rkp4c-7iaaa-aaaaa-aaaca-cai`) instead, with a plain [`IC_Call`](#inter-canister-calls). It is a call like any other: you encode its argument, attach the cycles and decode its reply yourself.

| Argument field     | Candid                                                                                               | What it does                                                                                                                                                                                                                                                                                      |
|--------------------|------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `subnet_selection` | `opt variant { Subnet : record { subnet : principal }; Filter : record { subnet_type : opt text } }` | `Subnet`: on that subnet, if it is a default subnet, one the caller is authorized for, or one of a subnet type. `Filter`: on a random subnet of that type. Left out, or `Filter` without a type: on a random subnet of the caller's authorized subnets if it has any, else of the default subnets |
| `settings`         | `opt canister_settings`                                                                              | As for the management canister. Without `controllers` (or left out), the calling canister is the only controller; with `controllers`, exactly those                                                                                                                                               |

- **The subnets to choose from** come from the CMC's queries `get_default_subnets` (the subnets anyone may create on) and `get_subnet_types_to_subnets` (the subnets of each type, such as `fiduciary`). The NNS can also authorize a principal to create on subnets that are not public.
- **The attached cycles pay for the creation,** and the rest becomes the new canister's balance. The creation fee depends on the size of the target subnet: on a 13-node subnet it is that of `cost_create_canister`, on a larger one it is more. Attach enough for the fee plus what the canister needs to allocate its memory. They come from the calling canister's balance, so do not let just any caller choose the amount: the example allows only a controller, and at most 10T cycles.
- **A failed creation is a reply, not a reject:** `variant { Ok : principal; Err : variant { Refunded : record { refund_amount : nat; create_error : text } } }`. With `Err`, the cycles come back to the caller, less a penalty of 100M cycles when the creation itself failed, e.g. on a subnet that does not exist or that the caller may not use. With less than 100B cycles attached, the CMC refunds them all without trying.
- **The call carries cycles, so use `IC_Call::unbounded_wait`:** with a bounded wait, the cycles could be lost on a timeout. The CMC is part of the IC and always replies, so the wait does not block an upgrade. `unbounded_wait` gives a compile warning (see [inter-canister calls](#inter-canister-calls)); the example acknowledges that one call with `IC_TrustedCallee{}`, so it compiles without the warning.
- **Then install the code** with `IC_Management::install_code`, on whichever subnet the new canister is. That needs the calling canister to be a controller of it: leave `controllers` out of `settings`, or include the calling canister in it. The example sets both the caller and itself, so whoever asked for the canister can also install its code.
- **In a native build,** set the CMC's reply with `mockIC.expect_call("rkp4c-7iaaa-aaaaa-aaaca-cai", "create_canister", ...)`.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_cmc.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_cmc.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_cmc.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_cmc\n"
  end="// docs end: demo_cmc"
%}
};
```

---

#### HTTPS outcalls

*Declaration:*

```C++
// ic_http.h
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_http.h"
  start="// docs start: http_outcall\n"
  end="// docs end: http_outcall"
%}
```

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: http_transform\n"
  end="// docs end: http_transform"
%}
}
```

`co_await IC_Management::http_request(request)` sends an HTTP request to a server on the internet, and gives its response.

- **Replicated, with a transform.** By default every node of the subnet sends the request, and the nodes must agree on the response. Responses usually differ per node (a date header, ...), so pass the name of a query of the canister as `transform_method`: every node passes its response through it, and the nodes agree on what it returns.
- **Non-replicated.** With `is_replicated = false`, one node sends the request. It is cheaper and needs no transform, but the response is not agreed on by consensus: use it only when you can trust the server's response, or verify it.
- **A transform query** reads its argument with `ic_api.from_wire(IC_HttpTransformArgs &)` and replies with `ic_api.to_wire(const IC_HttpOutcallResponse &)`:

```C++
void transform() WASM_SYMBOL_EXPORTED("canister_query transform");
void transform() {
  IC_API ic_api(CanisterQuery{std::string(__func__)}, false);
  IC_HttpTransformArgs args;
  ic_api.from_wire(args);
  args.response.headers.clear(); // the headers differ per node
  ic_api.to_wire(args.response);
}
```

---

#### ICRC-1 client

An example of calls to another canister: the [icrc1_client](https://github.com/icppWorld/icpp-demos/tree/main/canisters/icrc1_client) demo calls an ICRC-1 ledger. Its `icp.yaml` deploys a pinned `ic-icrc1-ledger` wasm next to it.

- **`token_info`** asks the ledger for its symbol, fee and decimals with one `IC_CallAll`: the three calls are in flight at the same time.
- **`transfer`** shows how to handle a `SysUnknown` error: the transfer may or may not have happened. The transfer is sent with a `created_at_time`, and the retry uses the same one. The ledger then recognizes the retry as the same transfer: if the first one went through, it answers `Duplicate` instead of transferring twice.
- **In a native build,** the ledger's responses are set with `mockIC.expect_call`, including a `timeout()` followed by a `Duplicate`, to test the retry.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/icrc1_client/src/icrc1_client.cpp):*

```C++
{%include "../../icpp-demos/canisters/icrc1_client/src/icrc1_client.cpp"%}
```

```C++
// file: src/icrc1_client.did
service : {
{%include "../../icpp-demos/canisters/icrc1_client/src/icrc1_client.did"
  start="// docs start: icrc1_client\n"
  end="// docs end: icrc1_client"
%}
};
```

---

#### to_wire

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: to_wire\n"
  end="// docs end: to_wire"
%}
}
```

Sends data to the wire in Candid format, assuming either no arguments, a single argument of a `CandidType` object, or a`CandidArgs` object to send multiple arguments.

C++ data structures are passed into the `CandidType` objects, and the `to_wire `function will serialize these values into a Candid byte stream to be sent over the wire.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_to_wire.cpp):*

Here is how to use `to_wire()` in your C++ method:

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_to_wire.cpp"%}
```

```C++
{%include-markdown "../../icpp-demos/canisters/api_reference/src/demo_to_wire.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_to_wire\n"
  end="// docs end: demo_to_wire"
%}
};
```

In this example, `to_wire()` is used to send data in various scenarios - with no arguments, with one argument, and with multiple arguments.

The `demo_to_wire_no_arg()` function creates an `IC_API` instance, calls `from_wire()` without any arguments, and then calls `to_wire()`. This is a basic use case where no data is received or sent over the wire.

The `demo_to_wire_one_arg()` function receives and sends a single `CandidTypeText` object. The `from_wire()` function is called with this object, which then deserializes the incoming Candid byte stream and maps the value onto the `hobby` string. After creating a response message using the received hobby and the caller's principal, it calls `to_wire()` to send the response.

Lastly, the `demo_to_wire_multiple_args()` function handles a scenario where multiple arguments are received and send. It defines a `CandidArgs` object, appends the expected arguments to that, and calls `from_wire()` with this object.  After constructing a response using the received hobby and the number of ICP earned from it, it calls `to_wire()` to send this response as a `CandidArgs` object.

This demonstrates how `to_wire()` can be effectively used to send data in a variety of use cases in your C++ methods.

The `demo.did` file describes the interface of the service in the Candid Interface Description Language. It declares the three query functions and specifies the Candid types each functions accepts as arguments and returns as values.

---

#### trap

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: demo_trap\n"
  end="// docs end: demo_trap"
%}
}
```

The `trap` method is a utility function that causes the canister's execution to be immediately terminated. It takes a string as an argument, which is used as the error message that's returned to the caller. This method can be called in situations where an unrecoverable error has occurred and you wish to halt execution and report an error to the user. The `trap` method accepts a C-style string (`const char *`) or a C++ string (`const std::string &`).

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_trap.cpp):*

Here is how to use `trap()` in your C++ method:

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_trap.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_trap.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_trap\n"
  end="// docs end: demo_trap"
%}
};
```

In this example, the `trap()` method is used to halt the execution of the canister and return an error message to the caller. The `demo_trap()` method retrieves the `CandidTypePrincipal` of the caller using the `get_caller()` method, then it creates an error message and passes it to `trap()`.

The `demo.did` file describes the interface of the service in the Candid Interface Description Language. It declares one query function, `demo_trap`, accepting no arguments and returning no values.

---

### utilities

This section outlines various utility functions designed to streamline the process of interacting with data structures within C++ smart contracts developed using icpp-pro.

---

#### **string_to_uint128_t and string_to_int128_t**

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: string_to_128\n"
  end="// docs end: string_to_128"
%}
}
```

The `string_to_uint128_t` &  `string_to_int128_t` functions serve to transform `std::string` values into `__uint128_t` and `__int128_t`  format. 

As `clang++` compiler extensions, these types cannot be initialized from string literals, thus necessitating these custom functions.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_to_string_128.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_string_to_int128.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_string_to_int128.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_string_to_int128\n"
  end="// docs end: demo_string_to_int128"
%}
};
```

---

#### to_string_128

*Declaration:*

```C++
// ic_api.h
class IC_API {
public:
{%include "../../icpp-pro/src/icpp/ic/icapi/ic_api.h"
  start="// docs start: to_string_128\n"
  end="// docs end: to_string_128"
%}
}
```

The `to_string_128` function serves to transform `__uint128_t` and `__int128_t` values into `std::string` format. As `clang++` compiler extensions, these types are not handled by `std::to_string`, thus necessitating this custom function.

*[Example](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/src/demo_to_string_128.cpp):*

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_to_string_128.cpp"%}
```

```C++
{%include "../../icpp-demos/canisters/api_reference/src/demo_to_string_128.h"%}
```

```C++
// file: src/demo.did
service : {
{%include "../../icpp-demos/canisters/api_reference/src/demo.did"
  start="// docs start: demo_to_string_128\n"
  end="// docs end: demo_to_string_128"
%}
};
```



---

## icpp.toml

The icpp.toml configuration file resides in the root of your project, and it defines 
the source files, and what compile & link flags to use.

You can select a different configuration toml file using the `--config` option

The build commands skip every file whose name starts with `._`, in the paths of your `icpp.toml` and in icpp-pro's own sources. macOS writes such an AppleDouble file next to each file on a volume without extended attributes, such as exFAT: it holds metadata, and compiling it fails.

icpp-pro has the following build commands:

**1. icpp build-wasm** 

- builds a wasm to deploy to an IC canister
- reads the `[build-wasm]` section of the `icpp.toml`
- run `icpp build-wasm --help` for options
- use `icpp build-wasm --config TOML_FILE_NAME` to use a different file for icpp.toml
- use `icpp build-wasm --to-compile mine-no-lib` to skip building the libraries: it links the libraries already in `build-library/`. It still builds them all when one is missing, or when this icpp-pro version did not build one of them, so that an upgrade never links the old version's code. Each library folder records the version that built it, in a full library build or a build of that one library. A `build-library/` folder, or a library folder in it, that is a symlink stops the build with an ERROR: remove the link
- use `icpp build-wasm --candid-library-dir DIR` to reuse a saved icpp-candid library, see [reusing the icpp-candid library](#reusing-the-icpp-candid-library)
- use `icpp build-wasm --jobs N` to compile fewer files at the same time, see [limiting parallel compiles](#limiting-parallel-compiles)

**2. icpp build-library** 

- builds a static library for inclusion in the wasm
- reads the `[[build-library]]` sections of the `icpp.toml`
- run `icpp build-library --help` for options
- use `icpp build-library --config TOML_FILE_NAME` to use a different file for icpp.toml
- use `icpp build-library --candid-library-dir DIR` to reuse a saved icpp-candid library, see [reusing the icpp-candid library](#reusing-the-icpp-candid-library)
- use `icpp build-library --jobs N` to compile fewer files at the same time, see [limiting parallel compiles](#limiting-parallel-compiles)

**3. icpp build-native**

- builds a native debug executable, for interactive debugging in VS Code
- reads the `[build-native]` section of the `icpp.toml`
- compiles with `-O2 -g` by default: optimized, so tests run many times faster, and with debug info. `NDEBUG` is not defined, so `assert` keeps working. To debug without optimization, as icpp-pro 7.3.0 and before did, add `"-O0"` to `cpp_compile_flags` and `c_compile_flags` of the `[build-native]` section, and of a `[[build-library-native]]` section for a library: your flags come after the defaults, so the last `-O` wins
- run `icpp build-native --help` for options
- use `icpp build-native --config TOML_FILE_NAME` to use a different file for icpp.toml
- use `icpp build-native --to-compile mine-no-lib` to skip building the libraries: it links the libraries already in `build-library-native/`. It still builds them all when one is missing, or when this icpp-pro version did not build one of them. A `build-library-native/` folder, or a library folder in it, that is a symlink stops the build with an ERROR: remove the link
- use `icpp build-native --candid-library-dir DIR` to reuse a saved icpp-candid library, see [reusing the icpp-candid library](#reusing-the-icpp-candid-library)
- use `icpp build-native --jobs N` to compile fewer files at the same time, see [limiting parallel compiles](#limiting-parallel-compiles)

**4. icpp build-library-native** 

- builds a static library for inclusion in the native executable
- reads the `[[build-library-native]]` sections of the `icpp.toml`
- run `icpp build-library-native --help` for options
- use `icpp build-library-native --config TOML_FILE_NAME` to use a different file for icpp.toml
- use `icpp build-library-native --candid-library-dir DIR` to reuse a saved icpp-candid library, see [reusing the icpp-candid library](#reusing-the-icpp-candid-library)
- use `icpp build-library-native --jobs N` to compile fewer files at the same time, see [limiting parallel compiles](#limiting-parallel-compiles)

A native library is built from the files and include folders of its `[[build-library]]` section, plus those of a `[[build-library-native]]` section with the same `lib_name`. Its compile flags come only from the `[[build-library-native]]` section, unless that section sets `inherit_compile_flags = true`: then it compiles with the `cpp_compile_flags` and `c_compile_flags` of the `[[build-library]]` section first, and its own after them. A define the library needs in both builds is then written once:

```toml
[[build-library]]
lib_name = "sqlite"
c_paths = ["sqlite/sqlite3.c"]
c_compile_flags = ["-DSQLITE_ENABLE_FTS5", "-DSQLITE_OMIT_LOAD_EXTENSION"]

[[build-library-native]]
lib_name = "sqlite"
inherit_compile_flags = true   # compile with the two defines above too
c_compile_flags = ["-g"]       # and with these, natively only
```

It is off by default, because a flag for the wasm build does not always work natively. If you repeat the flags of a `[[build-library]]` section in its `[[build-library-native]]` section, you can set `inherit_compile_flags = true` and drop the copies.

A flag that only the wasm build takes, such as `-msimd128`, goes in `wasm_flags` of the `[build-wasm]` section instead: every wasm compile gets it, those of the libraries included, and no native one. In `[build-native]`, in a library section or outside any section, it stops the build with an ERROR. After you change it, build once without `--to-compile mine-no-lib`, which links the libraries as they were built.

### Limiting parallel compiles

A build compiles several files at the same time, each in its own compiler process: at most as many as there are CPUs that the build may use. CPU affinity, a container's cpuset and its CPU quota (rounded up) count. (In icpp-pro 7.5.0 and 7.6.0 they do not, and all CPUs of the machine count: set a limit there.) On a machine that is short of memory, or that runs other work, set a lower limit:

```bash
export ICPP_JOBS=2          # for every build
icpp build-wasm --jobs 1    # for this build: the option wins over the variable
```

The option (`-j` for short) and the variable apply to `icpp build-wasm`, `build-native`, `build-library` and `build-library-native`, and to every file a build compiles, those of the libraries included. The value is a whole number of at least 1; anything else stops the build with an error. It does not limit the threads of the linker.

### Reusing the icpp-candid library

By default, every build compiles the icpp-candid library, about 100 C++ files, into the canister's folder (unless `--to-compile mine-no-lib` reuses the libraries). When you build many canisters, or the same canister over and over, as a CI pipeline does, you can instead keep the compiled library in a folder of your choice: the first build saves it there, and every later build with the same compile commands copies it from there instead of compiling it:

```bash
export ICPP_CANDID_LIBRARY_DIR=$HOME/.icpp-candid-library   # or: --candid-library-dir DIR
icpp build-wasm      # builds the library and saves it in the folder
icpp build-wasm      # reuses it (in this or any other canister with the same flags)
```

The option and the variable apply to `icpp build-wasm`, `build-native`, `build-library` and `build-library-native`. With `--to-compile mine-no-lib` they apply only when the libraries must be built again; otherwise no library is built.

- **A library is reused for the same compile commands**, the same list of source files, the same target (wasm or native), the same host (OS and architecture), the same compiler versions and the same icpp-pro and icpp-candid versions. The commands hold the paths of the installed packages (and for wasm, of the compiler), the default flags or your override of them (`cpp_compile_flags_defaults`, `c_compile_flags_defaults`), your canister's `cpp_compile_flags` / `c_compile_flags`, and `wasm_flags`. Your include folders (`cpp_include_dirs`, `c_include_dirs`) are not used for the library. A `[[build-library]]` or `[[build-library-native]]` section named `__ic_candid__` in your `icpp.toml` changes how the library is built, and its include folders are then used: what ends up in the commands is matched, but the content of its files, also the headers in its include folders, is not checked. Canisters with other flags get their own saved copy, and so does a native build after a compiler upgrade.
- **Nothing checks the sources.** The library is built from icpp-pro's `ic/` sources and icpp-candid's sources. Use the folder only while those don't change, e.g. one folder per CI run, or a CI cache keyed on them. If you change icpp-pro or icpp-candid in a checkout, use a new folder.
- **Headers your compile flags pass to the library** (`-I`, `-isystem`, `-include`) are not checked either. Use the folder only while they don't change, and only when they are the same in every canister that shares it: a relative path in a flag is the same text in every canister, so they share one saved copy, but it is resolved from each canister's own `build-library/__ic_candid__` (or `build-library-native/__ic_candid__`) folder.
- **The folder must be private to you,** because the library in it is linked into your canister. icpp-pro creates the folder, any missing parent folders, and its `wasm32-wasi` / `native` subfolders `0700`, and sets the folder and the subfolder a build uses to `0700` whenever it uses or saves a copy there. Each saved copy is a folder `0700` with files `0600`. It refuses to use a saved copy that is, or has a file that is, a symlink, another user's or writable by its group or by others. It refuses to use or save into the folder when the folder or a subfolder is a symlink or belongs to another user, or when any folder above it, up to `/` and also where a symlink leads, belongs to another user than you or root, or is writable by its group or by others and not sticky (`/tmp` is sticky, so a folder of your own in `/tmp` is fine). It then builds the library as usual. On macOS it also refuses all of these when an ACL lets another user than you or root write to them, or, for the folder, its subfolders and saved copies, to what is made in them, and when they are on a volume that ignores ownership. So use a folder of your own, not a fixed path in `/tmp` that another user may have created first.
- **It is off unless you set it**, and without it every build is exactly as before. Delete the folder to clear it.

**In GitHub Actions**, keep the wasm libraries between runs with `actions/cache`. The folder holds a `wasm32-wasi/` and a `native/` subfolder: cache only `wasm32-wasi/`, because a native library is large and depends on the runner's system compiler. A cache entry cannot be updated once saved, so give every job of every run its own key, and restore the latest one with `restore-keys`. A copy that no longer matches, e.g. after a new Python patch release or a flag change, is then built once and saved with that run, if the job succeeds: `actions/cache` saves only at the end of a successful job. To save also when a later step fails, use `actions/cache/restore` and `actions/cache/save` with `if: always()`.

```yaml
      - uses: actions/cache@v4
        with:
          path: ${{ runner.temp }}/candid-library/wasm32-wasi
          key: candid-lib-v1-${{ runner.os }}-${{ runner.arch }}-${{ hashFiles('requirements.txt') }}-${{ github.job }}-${{ strategy.job-index }}-run-${{ github.run_id }}-${{ github.run_attempt }}
          restore-keys: candid-lib-v1-${{ runner.os }}-${{ runner.arch }}-${{ hashFiles('requirements.txt') }}-${{ github.job }}-${{ strategy.job-index }}-run-
      - run: icpp build-wasm
        env:
          ICPP_CANDID_LIBRARY_DIR: ${{ runner.temp }}/candid-library
```

- **The part before the run id** (the prefix in `restore-keys`) holds the job, so each job of the workflow restores its own latest entry, also when jobs build with different flags. Job ids are unique only within a workflow: if another workflow has a job with the same id, add a name for the workflow to the prefix. It must change when the sources do, because nothing checks them. For icpp-pro installed from PyPI, the sources are fixed by the versions, which each saved copy is already matched on: `requirements.txt` in the prefix only starts a fresh folder when you upgrade.
- **A checkout of icpp-pro or icpp-candid** must add its sources to the prefix, in both `key` and `restore-keys`, without the files Python writes there when it is installed or imported, which differ on every run: e.g. `hashFiles('src/icpp/**', 'icpp-candid/src/icpp_candid/**', '!**/__pycache__/**')`. Add the headers your compile flags pass to the library, and the files of an `__ic_candid__` section of your own, if any.
- **Every successful job saves a new entry on every run**, with every copy the folder holds, also those of flags you no longer use. With the default flags a wasm copy is about 15 MB, or about 2 MB compressed in the cache; other flags can make it much larger (over 200 MB with the default flags overridden), and GitHub evicts the oldest entries when the repository's cache is full, but that may also evict your other caches. Change `v1` to start over. If your cache quota is tight, use the prefix alone as the key (without its trailing `-run-`), without `restore-keys`: then each job's key is saved once, and a copy built for new flags is only kept when the prefix changes.

### The post-link pipeline

After the compiler and linker have done their work, `icpp build-wasm` runs a
fixed sequence of steps. Two of them are worth understanding, because the
order between them is a contract you can rely on:

```
link  ->  wasi2ic  ->  built-in globals-limit fix  ->  post_wasm_function  ->  metadata sections  ->  export check
```

**The exports.** The wasm exports only the entry points you declare with
`WASM_SYMBOL_EXPORTED`, plus its memory. The Internet Computer refuses a wasm
with more than 1100 exports of any kind, on install, and also on every call to
an installed canister once its replica compiles the wasm again. The last step
checks the deployed wasm against that limit and the IC's two older export
limits: at most 1000 query, composite query and update methods, whose names
(without the `canister_query ` etc. prefix) may be 20000 bytes long together.
It also checks the IC's rules for names that start with `canister_`: a method
name may be exported only once, under one of query, composite query and
update, and any other `canister_` name must be one of the IC's system
functions, such as `canister_init` or `canister_global_timer`. The build fails
with an ERROR when the wasm breaks one, also when your `post_wasm_function`
added the exports, and warns when the wasm exports no query or update method.

Declare every entry point with `WASM_SYMBOL_EXPORTED`. A function with only
an `asm("canister_query ...")` label and default visibility is not exported:
icpp-pro no longer links with `-Wl,--export-dynamic`, which exported every
symbol with default visibility, including over 2000 from libc++ and the WASI
polyfill.

**The globals-limit fix (IC0505).** The Internet Computer refuses to install a
wasm module that defines more than 1000 globals, with the error `IC0505`. A
wasi-sdk build of a large C++ project linked with `-Wl,--export-dynamic`
passed that limit easily - not because the code needs those globals, but
because they were *exported*, and an exported global can never be considered
dead. icpp-pro therefore removes the global exports and lets Binaryen's
optimizer drop the globals that are now unused. Without `--export-dynamic`, a
wasm exports no globals of its own, so this step now mostly strips dead code
and the name section; it still protects a project that exports globals itself.

This runs by default, so a project that would have hit the limit simply works.
Set `fix_globals_limit = false` in `[build-wasm]` to switch it off.

**The backup.** The fix writes `build/<canister>_before_opt_internal.wasm`
before it touches anything. That file is the wasm as it was, which matters
because the optimizer strips the wasm *name section*: run the optimized wasm
under a tool like wasmtime and a backtrace shows `<wasm function 42>`, while
the backup shows real function names. Keep it for debugging; never deploy it:
it skipped the optimizer and the metadata sections.

The `_internal` in that name is deliberate. A hand-written
`post_wasm_function` conventionally saves what it was handed as
`<canister>_before_opt.wasm`, so the two steps use different names and both
copies survive a build. They hold different stages, which is exactly what you
want: `_before_opt_internal` is the wasm before the built-in fix, and a hook's
`_before_opt` is the wasm as that hook received it.

**Your own step runs second.** `post_wasm_function` is called after the
built-in fix, so what your function receives is always an already-valid wasm.
Two notes follow:

- You are free to keep your own backup under the conventional
  `<canister>_before_opt.wasm`; it will not collide with the built-in one.
- If your function already applies the globals-limit fix, set
  `fix_globals_limit = false` rather than letting it run twice. Applying it
  twice is a semantic no-op but re-emits the binary, and on a large module
  that moves your wasm hash.

One subtlety if you care about reproducible builds: re-reading and re-writing a
wasm through Binaryen can change the output bytes *even when the pass does
nothing*, because its binary emitter is not a fixed point over a round-trip.
Any custom pass you add may therefore move your wasm hash.

The content of the `icpp.toml` is best explained by this annotated example.

Note that for the lists of paths & dirs, you can use python glob operators, like `"scr/*.cpp"`

```toml
[build-wasm]
# The name of the canister, must match definition in icp.yaml.
# - ASCII letters, digits, `_` and `-`, starting with a letter, digit or `_`:
#   the names that both icp.yaml and icpp accept
canister = "my_canister"
# The relative path to the candid file of the canister
did_path = "src/my_canister.did"
# A list of relative paths to the C++ files of the canister
cpp_paths = ["src/*.cpp", "src1/more/*.cpp"]
# A list of relative directory paths, where the compiler must look for C++ header files.
# - by default, the compiler already checks the directory where the toml file resides and the src sub-directory
cpp_include_dirs = ["src/vendors/*"]
# A list of additional C++ compile flags.
cpp_compile_flags = ["-D JSON_HAS_FILESYSTEM=0"]
# A list of additional link flags.
cpp_link_flags = []
# A list of relative paths to the C files of the canister
c_paths = []
# A list of relative directory paths, where the compiler must look for C header files.
# - by default, the compiler already checks the directory where the toml file resides and the src sub-directory
c_include_dirs = []
# A list of additional C compile flags.
c_compile_flags = []
# The built-in globals-limit fix (IC0505). On by default; see "The post-link
# pipeline" below. Set to false only if your own post_wasm_function already
# applies it - running it twice destroys the _before_opt backup.
fix_globals_limit = true
# The chunk size of the file system in stable memory, in bytes: 4096, 8192,
# 16384, 32768 or 65536. Leave it out for the default, 16384. It is fixed once
# a file exists: see "The chunk size of the file system" in File & Data Persistence
stable_fs_chunk_size = 65536
# Flags for every wasm compile, C and C++: the canister, each [[build-library]]
# and the icpp-candid library. Never for a native build, so a wasm-only flag,
# such as -msimd128 for wasm SIMD, is set once, here
wasm_flags = ["-msimd128"]
# hook: your own post-link step, run AFTER the built-in globals-limit fix
post_wasm_function = "scripts.optimize_wasm.main"
# Seldomly used - if non-empty, these replace the internal default compile & link
# flags; the flags a canister needs are always applied. Here they also apply to
# the icpp-candid library, unless your icpp.toml has its own [[build-library]]
# section named __ic_candid__, which then gets only the defaults it sets. In a
# [[build-library]] section, they apply to that library only
cpp_compile_flags_defaults = []
# cpp_link_flags_defaults, if non-empty, replaces the optional default link
# flags (WASM_LDFLAGS); the flags a canister needs are always applied, see
# "Decoding untrusted messages" above
cpp_link_flags_defaults = []
c_compile_flags_defaults = []
[build-native]
# A list of relative paths to the additional C++ files to include in the native debug build.
# - the native debug build uses ALL the files listed in the [build-wasm] section, plus these
# - typically, it is just a main program with calls to canister methods, using the MockIC
cpp_paths = ["native/main.cpp"]
# A list of relative directory paths, where the compiler must look for C++ header files.
# - the native debug build uses ALL the include_dirs listed in the [build-wasm] section, pluse these
cpp_include_dirs = []
# A list of additional C++ compile flags.
# - the native debug build has it's own unique flags, and is NOT using the ones listed in the [build-wasm] section
# - they come after the defaults (-O2 -g), so eg. "-O0" turns the optimization off
cpp_compile_flags = []
# A list of additional link flags.
# - the native debug build has it's own unique flags, and is NOT using the ones listed in the [build-wasm] section
cpp_link_flags = []
# A list of relative paths to the additional C files to include in the native debug build.
# - the native debug build uses ALL the files listed in the [build-wasm] section, plus these
c_paths = []
# A list of relative directory paths, where the compiler must look for C header files.
# - the native debug build uses ALL the include_dirs listed in the [build-wasm] section, pluse these
c_include_dirs = []
# A list of additional C compile flags.
# - the native debug build has it's own unique flags, and is NOT using the ones listed in the [build-wasm] section
# - they come after the defaults (-O2 -g), so eg. "-O0" turns the optimization off
c_compile_flags = []
# Seldomly used - if non-empty, these replace the internal default compile & link
# flags; the flags a canister needs are always applied
cpp_compile_flags_defaults = []
cpp_link_flags_defaults = []
c_compile_flags_defaults = []

[[build-library]]
# Name of the static library: ASCII letters, digits, `_`, `.` and `-`, and it starts with a letter, digit or `_`
lib_name = "libhello"
# Meaning of all fields below are same as described in [build-wasm]; wasm_flags is read only there
cpp_paths = ["libhello/*.cpp"]
cpp_include_dirs = []
cpp_compile_flags = []
c_paths = []
c_include_dirs = []
c_compile_flags = []

[[build-library]]
# Name of the static library: ASCII letters, digits, `_`, `.` and `-`, and it starts with a letter, digit or `_`
lib_name = "libworld"
# Meaning of all fields below are same as described in [build-wasm]; wasm_flags is read only there
cpp_paths = ["libworld/*.cpp"]
cpp_include_dirs = []
cpp_compile_flags = []
c_paths = []
c_include_dirs = []
c_compile_flags = []

```

---

## hooks


icpp-pro has a build pipeline to go from C++ code to an Internet Computer compatible wasm:

`cpp > objects > libs > wasi.wasm > wasm`

You can write your own Python function, and tell icpp-pro about it in the icpp.toml project file.

An example can be found in [canister_hooks](https://github.com/icppWorld/icpp-pro/tree/main/test/canisters/canister_hooks):

```bash
# File structure:
|- icpp.toml            # the icpp-pro project file
|- scripts              # a folder with your custom scripts
|  |- __init__.py       # turns this folder into a python package
|  |- optimize_wasm.py  # your python module, with a fuction `main`
```

```toml
# file: icpp.toml
[build-wasm]
post_wasm_function = "scripts.optimize_wasm.main"
```

icpp-pro will then call your post_wasm_function at the appropriate time.

---

## MockIC


The MockIC is a unique feature of icpp-pro. It allows you to test & 
interactively debug your C++ code using a native debug executable.

You use it in the following developer friendly workflow:

- create a set of unit tests in a main program, typically `native/main.cpp`
- build a native debug executable using the `icpp build-native` command
- this creates the executable `build-native/mockic.exe`
- debug it in VS Code, using [CodeLLDB](https://github.com/vadimcn/vscode-lldb/blob/v1.8.1/MANUAL.md)
- you can also run it from the command line, which is recommended to do in a CI/CD pipeline

This approach accelerates development:

- native debug builds are much faster than the optimized wasm builds
- you can skip the deploy step
- you can debug with VS Code, setting breakpoints and explore the data
- you do NOT have to rely on debug_print statements, although you can use them as usual

Because the MockIC uses the exact same code for Candid decoding and encoding as when
your code is running in a canister using WebAssembly, the data flow of messages coming in 
over the wire and going out to the wire is accurately modeled. You can build realistic 
test scenarios, and then debug them interactively.

We rely on this capability extensively and it increases development velocity tremendously. 
Being able to debug with breakpoints, explore the content of your data and step through 
the code as it runs is simply invaluable.

A good example how we used this capability is by looking at the 
[native/main.cpp](https://github.com/icppWorld/icpp_llm/blob/main/icpp_llama2/native/main.cpp) file for icpp_llama2, the backend canister of [ICGPT](https://icgpt.onicai.com/). 
It would have been very difficult to port this LLM to the IC without native debug capability.

The way you use it is best explained by these code snipperts of the [native/main.cpp](https://github.com/icppWorld/icpp-demos/blob/main/canisters/api_reference/native/main.cpp)
file from our api-reference demo canister.

You need to pass in the serialized candid arguments as a hex string. For that, we recommend using `didc`.


```C++
// file: native/main.cpp

#include "main.h"

#include <iostream>

// include files declaring the canister methods we want to test
#include "../src/demo_candid_type_bool.h"
#include "../src/demo_trap.h"

// The Mock IC coming with icpp-pro
#include "mock_ic.h"

int main() {
  MockIC mockIC(true); // 'true' will debug_print

  // -----------------------------------------------------------------------------
  // Configs for the tests:

  // The pretend principal of the caller
  std::string my_principal{
      "expmt-gtxsw-inftj-ttabj-qhp5s-nozup-n3bbo-k7zvn-dg4he-knac3-lae"};

  bool silent_on_trap = true;

  // -----------------------------------------------------------------------------
  // Call a canister method and check the response:
  // Arguments to the run_test method of the mockIC:
  //   "demo_candid_type_bool" : name of the unit test
  //   demo_candid_type_bool   : the method to call:
  //                             -> must be defined in include above
  //                             -> mockIC internally uses a callback mechanism
  //   "4449444c00017e01"      : the hex string of the encoded argument.
  //   "4449444c00017e01"      : the hex string of the encoded expected result.
  //                             -> the method must send this reply
  //                             -> when empty, the reply is not checked
  //   silent_on_trap          : true  - when canister method traps, mockIC will not print the trap message
  //                             false - when canister method traps, mockIC will print the trap message
  //   my_principal            : a pretend principal of the caller
  //
  mockIC.run_test("demo_candid_type_bool", demo_candid_type_bool,
                  "4449444c00017e01", // didc encode '(true)'
                  "4449444c00017e01", // didc decode 4449444c00017e01
                  silent_on_trap, my_principal);

  // -----------------------------------------------------------------------------
  // Call a canister method and verify it traps:
  // Arguments to the run_trap_test method of the mockIC:
  //   "demo_trap"             : name of the unit test
  //   demo_trap               : the method to call:
  //                             -> must be defined in include above
  //                             -> mockIC internally uses a callback mechanism
  //   "4449444c0000"          : the hex string of the encoded argument.
  //   silent_on_trap          : true  - when canister method traps, mockIC will not print the trap message
  //                             false - when canister method traps, mockIC will print the trap message
  //   my_principal            : a pretend principal of the caller

  // Verify that a this method traps
  // '()' -> trap message
  mockIC.run_trap_test("demo_trap", demo_trap, "4449444c0000", silent_on_trap,
                       my_principal);

  // To check why it traps, pass a part of the trap message as well:
  //   mockIC.run_trap_test("demo_trap", demo_trap, "4449444c0000",
  //                        silent_on_trap, my_principal, "part of the message");
  
  // -----------------------------------------------------------------------------
  // prints a summary of the unit tests.
  // - returns 0 if all tests pass
  // - returns 1 if any tests failed
  return mockIC.test_summary();
}
```

### Tests in Candid text

`run_test_text` and `run_trap_test_text` take the argument in Candid text, as `icp canister call` does, and `run_test_text` checks the reply in Candid text. `didc` encodes the argument and decodes the reply, with the types of the method in your `.did` file, so `didc` must be on the PATH ([didc releases](https://github.com/dfinity/candid/releases)). The path of the `.did` file is relative to the folder the test runs in: the canister's folder, for `icpp run-native`.

```C++
  const std::string did_path{"src/demo.did"};

  // Passes when the reply contains the expected text. A run of white space
  // counts as one space, so the text need not be laid out as didc prints it.
  std::string reply;
  mockIC.run_test_text("greet", greet, did_path, "greet", "(\"C++ Developer\")",
                       "greeting = \"Hello C++ Developer!\"", silent_on_trap,
                       my_principal, &reply); // reply: the whole decoded reply

  // With an empty expected reply, the method must still send a reply that fits
  // the .did file
  mockIC.run_test_text("greet", greet, did_path, "greet", "(\"C++ Developer\")");

  mockIC.run_trap_test_text("set_domain by anonymous", set_domain, did_path,
                            "set_domain", "(\"x\")", silent_on_trap, "2vxsx-fae",
                            "controllers only");
```

The reply is compared as `didc` prints it, with every run of white space read as one space, also inside a text value. `didc` lays out a long reply over several lines, so check a part of it, like `greeting = "Hello C++ Developer!"`, rather than the whole reply. With an expected reply that is empty, or only white space, the text is not compared, but the method must still send a reply that `didc` can decode with the method's types.

A test also fails when `didc` cannot encode the argument, for example for a method that is not in the `.did` file, or for text that is not Candid.

### The performance counter in native tests

`ic0.performance_counter` counts wasm instructions in a canister. Natively there are none to count, so the Mock IC returns the nanoseconds of the steady clock. Code that works until a budget runs out, like `while (IC_API::performance_counter() < budget)`, then stops after the first round, or runs a different number of rounds every time. In such a test, feed it a counter of your own, and turn it off again afterwards:

```C++
  // Every reading adds 1M, so a loop that runs until a budget of 10M ends
  uint64_t counter = 0;
  mockIC.set_performance_counter(
      [&counter](uint32_t) -> uint64_t { return counter += 1'000'000; });
  // ... the tests of code that loops until the budget runs out ...
  mockIC.clear_performance_counter();
```

---

## Smoke Test

🚧 *This documentation section is currently under construction!* 🚧

---