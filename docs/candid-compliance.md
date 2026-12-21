# Candid Compliance

icpp-pro is 100% compliant with the [Candid Interface Specification](https://github.com/dfinity/candid/blob/572c80a/spec/Candid.md) (spec 0.1.8, dfinity/candid@572c80a), within its [limits](#limits): it decodes every message of the spec, and encodes every value, recursive types included, to the bytes of the reference implementation. All 472 asserts of the official suite pass, and all 1190 asserts with the Candid tests of the Rust and Motoko CDKs. Decoding is compliant from icpp-pro 7.1.0rc1, encoding from 7.1.0rc2.

Every message your canister receives is decoded by one decoder, which follows the spec: the typed API (`CandidType*` with `ic_api.from_wire`) and the dynamic `CandidValue` both use it. Every message it sends is encoded by one encoder, `CandidEncoder`, from either of them. So what is tested here holds for your own methods.

---

## The tests

The [compliance canister](https://github.com/icppWorld/icpp-pro/tree/main/test/canisters/canister_candid_compliance) runs the official test suite of the specification, and the Candid tests of the Rust and Motoko CDKs, ported. Every assert passes, natively and deployed to a local network, in CI on every push. There is no skip list.

| Source                                                              | Asserts  |
|---------------------------------------------------------------------|----------|
| Official suite: `prim.test.did`                                     | 168      |
| Official suite: `construct.test.did`                                | 169      |
| Official suite: `reference.test.did`                                | 50       |
| Official suite: `subtypes.test.did`                                 | 58       |
| Official suite: `spacebomb.test.did`                                | 17       |
| Official suite: `overshoot.test.did`                                | 10       |
| **Official suite, dfinity/candid@572c80a**                          | **472**  |
| Rust CDK, `rust/candid` and `rust/candid_parser` tests, same commit | 512      |
| Motoko, `test/run-deser` and `test/run-drun/idl-*.mo`, at `01aee06` | 185      |
| icpp-candid's own encode vectors                                    | 21       |
| **Total**                                                           | **1190** |

An assert is one of:

- A message that must decode at the given types, or must be rejected.
- Two values that must decode to the same value, or to different ones. A side is a message or a textual Candid value.
- A value that the typed API must encode to exactly the reference's bytes, from the CDK's own test or from `didc` 0.6.2, and that must decode back to the same value: 124 of the asserts, 15 of them of recursive types.

Motoko's `test/idl/*.did` tests check the parsing of `.did` files, which icpp-candid does not do, and are not ported.

---

## Decoding follows the spec

From 7.1.0rc1, the decoder coerces each value to the type you expect, as the spec defines it:

- **Subtyping.** A `nat` decodes as an `int`; a value of type `T` decodes as an `opt T`; anything decodes as `reserved`; a `service` decodes as a `principal`. A record may have more fields on the wire than you expect, and a variant may have fewer cases.
- **Opt.** A value that does not coerce to the type in an `opt` decodes as `null`, as do `null` and `reserved` on the wire.
- **Arguments.** Arguments on the wire that you do not expect are read and skipped. An argument you expect that is not on the wire must be an `opt`, `null` or `reserved`, and is `null`.
- **References.** A `func` or `service` reference decodes when its type is a subtype of the one you expect, also for recursive types.

The decoder rejects, with a trap and a clear message, what earlier versions accepted:

- Bytes after the last argument.
- A `bool` other than 0 or 1.
- Text that is not valid UTF-8, also in a value that is skipped.
- Record or variant field ids that are not sorted, are repeated, or are larger than 32 bits.
- A principal longer than 29 bytes.
- Argument types that are not valid, also when you expect no arguments.

---

## Encoding

From 7.1.0rc2, the encoder writes the bytes the Rust CDK and `didc encode` write:

- **The type table** is built once, when the message is serialized, from the types of its arguments, in the order of the Rust CDK: depth first, each entry numbered before its parts. Equal types share one entry, and a type that is not used is not written.
- **Values** are checked against their type before they are written, with the checks and [limits](#limits) of the decoder: what icpp-pro encodes, it decodes.

## Recursive types

A recursive type, such as `type List = opt record { head : int; tail : List }`, is a `CandidTypeGraph` with a named node, and its value a `CandidValue`. [`CandidTypeValue`](api-reference.md#candidtypevalue) puts them in a message, as an argument or inside a record, variant, opt or vec, to send or to receive:

```C++
CandidTypeGraph g;
int list = list_type(g); // reserve() the List, then define() it
CandidValue v;
ic_api.from_wire(CandidTypeValue{g, list, &v});      // receive a List
ic_api.to_wire(CandidTypeValue{g, list, v});         // send it back
```

The compliance canister's `list` and `list_sum` methods do this, and their replies are checked byte for byte against `didc encode`. The value is a generic `CandidValue` tree: binding a recursive type to your own C++ struct is not supported.

---

## Limits

The spec leaves limits to the implementation. A message over a limit traps.

| Limit                                                 | Value     |
|-------------------------------------------------------|-----------|
| Nesting depth of values, also of skipped ones         | 128       |
| Values that take no bytes on the wire, per message    | 1,000,000 |
| Entries in the type table                             | 10,000    |

The limits hold for encoding too. A recursive value nests one level per step of its type: a `List` as above takes two levels per element, so it holds at most 63 elements.

A value that takes no bytes on the wire is a `null`, a `reserved`, or a record whose fields are all such values. A few bytes can declare a great many of them, so they are counted, as the [spacebomb tests](https://github.com/dfinity/candid/blob/master/test/spacebomb.test.did) require.

The decoder holds such values once: a `vec null` holds one element and its length, and the records of a nested record of such fields are held once per type. A message of a few bytes does not make the decoder hold much more memory than its size.

Two things to know when you decode untrusted messages:

- The typed API gives every element of a vec to your code. A `vec null` of a million elements, decoded as a `vec opt nat` into a `std::vector`, makes a million `std::nullopt` elements in your vector, as it does in Rust's `Vec<Option<T>>`.
- `CandidValue::to_text()` writes a `nat` or `int` in decimal, which takes time quadratic in its length. Decoding a large number is linear; printing one from an untrusted message is not.

---

## Hardening

- The decoder reads the message through two functions only, both bounds-checked. `make check-decoder-reads`, part of the static checks in CI, fails when any other code reads it.
- The decoder is fuzzed with libFuzzer, under AddressSanitizer and UndefinedBehaviorSanitizer. The seeds are every message of the compliance tests. Each input is also checked for the memory it makes the decoder hold, against the size of the message.
- Every message that decodes is encoded again, which must decode to the same values and encode to the same bytes a second time.
- The encoder is fuzzed on its own, with values that do not fit their types: it must refuse them, or write bytes that decode at the same types.
- CI fuzzes on every push: every seed and every saved input, then 60 seconds per fuzz target. Before a release, each target is fuzzed for an hour, unless neither the Candid library nor the fuzz tests changed since the last release that had this run. The [release notes](release-notes.md) say which releases had it.
