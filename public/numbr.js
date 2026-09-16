"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // data/currencies.json
  var require_currencies = __commonJS({
    "data/currencies.json"(exports, module) {
      module.exports = {
        AED: {
          name: "United Arab Emirates dirham",
          dp: 2
        },
        AFN: {
          name: "Afghan afghani",
          dp: 2
        },
        ALL: {
          name: "Albanian lek",
          dp: 2
        },
        AMD: {
          name: "Armenian dram",
          dp: 2
        },
        ANG: {
          name: "Netherlands Antillean guilder",
          dp: 2
        },
        AOA: {
          name: "Angolan kwanza",
          dp: 2
        },
        ARS: {
          name: "Argentine peso",
          dp: 2
        },
        AUD: {
          name: "Australian dollar",
          dp: 2
        },
        AWG: {
          name: "Aruban florin",
          dp: 2
        },
        AZN: {
          name: "Azerbaijani manat",
          dp: 2
        },
        BAM: {
          name: "Bosnia and Herzegovina convertible mark",
          dp: 2
        },
        BBD: {
          name: "Barbados dollar",
          dp: 2
        },
        BDT: {
          name: "Bangladeshi taka",
          dp: 2
        },
        BGN: {
          name: "Bulgarian lev",
          dp: 2
        },
        BHD: {
          name: "Bahraini dinar",
          dp: 3
        },
        BIF: {
          name: "Burundian franc",
          dp: 0
        },
        BMD: {
          name: "Bermudian dollar",
          dp: 2
        },
        BND: {
          name: "Brunei dollar",
          dp: 2
        },
        BOB: {
          name: "Boliviano",
          dp: 2
        },
        BRL: {
          name: "Brazilian real",
          dp: 2
        },
        BSD: {
          name: "Bahamian dollar",
          dp: 2
        },
        BTN: {
          name: "Bhutanese ngultrum",
          dp: 2
        },
        BWP: {
          name: "Botswana pula",
          dp: 2
        },
        BYN: {
          name: "Belarusian ruble",
          dp: 2
        },
        BYR: {
          name: "Belarusian ruble",
          dp: 2
        },
        BZD: {
          name: "Belize dollar",
          dp: 2
        },
        CAD: {
          name: "Canadian dollar",
          dp: 2
        },
        CDF: {
          name: "Congolese franc",
          dp: 2
        },
        CDN: {
          name: "Canadian dollar",
          dp: 2
        },
        CHF: {
          name: "Swiss franc",
          dp: 2
        },
        CLF: {
          name: "Unidad de Fomento",
          dp: 4
        },
        CLP: {
          name: "Chilean peso",
          dp: 0
        },
        CNH: {
          name: "Chinese yuan",
          dp: 2
        },
        CNY: {
          name: "Chinese yuan",
          dp: 2
        },
        COP: {
          name: "Colombian peso",
          dp: 2
        },
        CRC: {
          name: "Costa Rican colon",
          dp: 2
        },
        CSK: {
          name: "Czech koruna",
          dp: 2
        },
        CUC: {
          name: "Cuban convertible peso",
          dp: 2
        },
        CUP: {
          name: "Cuban peso",
          dp: 2
        },
        CVE: {
          name: "Cape Verdean escudo",
          dp: 2
        },
        CZK: {
          name: "Czech koruna",
          dp: 2
        },
        DJF: {
          name: "Djiboutian franc",
          dp: 0
        },
        DKK: {
          name: "Danish krone",
          dp: 2
        },
        DOP: {
          name: "Dominican peso",
          dp: 2
        },
        DZD: {
          name: "Algerian dinar",
          dp: 2
        },
        EGP: {
          name: "Egyptian pound",
          dp: 2
        },
        ERN: {
          name: "Eritrean nakfa",
          dp: 2
        },
        ETB: {
          name: "Ethiopian birr",
          dp: 2
        },
        EUR: {
          name: "Euro",
          dp: 2
        },
        FJD: {
          name: "Fiji dollar",
          dp: 2
        },
        FKP: {
          name: "Falkland Islands pound",
          dp: 2
        },
        GBP: {
          name: "Pound sterling",
          dp: 2
        },
        GEL: {
          name: "Georgian lari",
          dp: 2
        },
        GHS: {
          name: "Ghanaian cedi",
          dp: 2
        },
        GIP: {
          name: "Gibraltar pound",
          dp: 2
        },
        GMD: {
          name: "Gambian dalasi",
          dp: 2
        },
        GNF: {
          name: "Guinean franc",
          dp: 0
        },
        GTQ: {
          name: "Guatemalan quetzal",
          dp: 2
        },
        GYD: {
          name: "Guyanese dollar",
          dp: 2
        },
        HKD: {
          name: "Hong Kong dollar",
          dp: 2
        },
        HNL: {
          name: "Honduran lempira",
          dp: 2
        },
        HRK: {
          name: "Croatian kuna",
          dp: 2
        },
        HTG: {
          name: "Haitian gourde",
          dp: 2
        },
        HUF: {
          name: "Hungarian forint",
          dp: 2
        },
        IDR: {
          name: "Indonesian rupiah",
          dp: 2
        },
        ILS: {
          name: "Israeli new shekel",
          dp: 2
        },
        INR: {
          name: "Indian rupee",
          dp: 2
        },
        IQD: {
          name: "Iraqi dinar",
          dp: 3
        },
        IRR: {
          name: "Iranian rial",
          dp: 2
        },
        ISK: {
          name: "Icelandic kr\xF3na",
          dp: 0
        },
        JMD: {
          name: "Jamaican dollar",
          dp: 2
        },
        JOD: {
          name: "Jordanian dinar",
          dp: 3
        },
        JPY: {
          name: "Japanese yen",
          dp: 0
        },
        KES: {
          name: "Kenyan shilling",
          dp: 2
        },
        KGS: {
          name: "Kyrgyzstani som",
          dp: 2
        },
        KHR: {
          name: "Cambodian riel",
          dp: 2
        },
        KMF: {
          name: "Comoro franc",
          dp: 0
        },
        KPW: {
          name: "North Korean won",
          dp: 2
        },
        KRW: {
          name: "South Korean won",
          dp: 2
        },
        KWD: {
          name: "Kuwaiti dinar",
          dp: 3
        },
        KYD: {
          name: "Cayman Islands dollar",
          dp: 2
        },
        KZT: {
          name: "Kazakhstani tenge",
          dp: 2
        },
        LAK: {
          name: "Lao kip",
          dp: 2
        },
        LBP: {
          name: "Lebanese pound",
          dp: 2
        },
        LKR: {
          name: "Sri Lankan rupee",
          dp: 2
        },
        LRD: {
          name: "Liberian dollar",
          dp: 2
        },
        LSL: {
          name: "Lesotho loti",
          dp: 2
        },
        LTL: {
          name: "Lithuanian litas",
          dp: 2
        },
        LVL: {
          name: "Latvian lats",
          dp: 2
        },
        LYD: {
          name: "Libyan dinar",
          dp: 3
        },
        MAD: {
          name: "Moroccan dirham",
          dp: 2
        },
        MDL: {
          name: "Moldovan leu",
          dp: 2
        },
        MGA: {
          name: "Malagasy ariary",
          dp: 2
        },
        MKD: {
          name: "Macedonian denar",
          dp: 2
        },
        MMK: {
          name: "Myanmar kyat",
          dp: 2
        },
        MNT: {
          name: "Mongolian t\xF6gr\xF6g",
          dp: 2
        },
        MOP: {
          name: "Macanese pataca",
          dp: 2
        },
        MRO: {
          name: "Mauritanian ouguiya",
          dp: 2
        },
        MUR: {
          name: "Mauritian rupee",
          dp: 2
        },
        MVR: {
          name: "Maldivian rufiyaa",
          dp: 2
        },
        MWK: {
          name: "Malawian kwacha",
          dp: 2
        },
        MXN: {
          name: "Mexican peso",
          dp: 2
        },
        MYR: {
          name: "Malaysian ringgit",
          dp: 2
        },
        MZN: {
          name: "Mozambican metical",
          dp: 2
        },
        NAD: {
          name: "Namibian dollar",
          dp: 2
        },
        NGN: {
          name: "Nigerian naira",
          dp: 2
        },
        NIO: {
          name: "Nicaraguan c\xF3rdoba",
          dp: 2
        },
        NOK: {
          name: "Norwegian krone",
          dp: 2
        },
        NPR: {
          name: "Nepalese rupee",
          dp: 2
        },
        NZD: {
          name: "New Zealand dollar",
          dp: 2
        },
        OMR: {
          name: "Omani rial",
          dp: 3
        },
        PAB: {
          name: "Panamanian balboa",
          dp: 2
        },
        PEN: {
          name: "Peruvian sol",
          dp: 2
        },
        PGK: {
          name: "Papua New Guinean kina",
          dp: 2
        },
        PHP: {
          name: "Philippine peso[13]",
          dp: 2
        },
        PKR: {
          name: "Pakistani rupee",
          dp: 2
        },
        PLN: {
          name: "Polish z\u0142oty",
          dp: 2
        },
        PYG: {
          name: "Paraguayan guaran\xED",
          dp: 0
        },
        QAR: {
          name: "Qatari riyal",
          dp: 2
        },
        RMB: {
          name: "Renminbi",
          dp: 2
        },
        RON: {
          name: "Romanian leu",
          dp: 2
        },
        RSD: {
          name: "Serbian dinar",
          dp: 2
        },
        RUB: {
          name: "Russian ruble",
          dp: 2
        },
        RWF: {
          name: "Rwandan franc",
          dp: 0
        },
        SAR: {
          name: "Saudi riyal",
          dp: 2
        },
        SBD: {
          name: "Solomon Islands dollar",
          dp: 2
        },
        SCR: {
          name: "Seychelles rupee",
          dp: 2
        },
        SDG: {
          name: "Sudanese pound",
          dp: 2
        },
        SEK: {
          name: "Swedish krona",
          dp: 2
        },
        SGD: {
          name: "Singapore dollar",
          dp: 2
        },
        SHP: {
          name: "Saint Helena pound",
          dp: 2
        },
        SLL: {
          name: "Sierra Leonean leone",
          dp: 2
        },
        SOS: {
          name: "Somali shilling",
          dp: 2
        },
        SRD: {
          name: "Surinamese dollar",
          dp: 2
        },
        SSP: {
          name: "South Sudanese pound",
          dp: 2
        },
        STD: {
          name: "Sao Tome & Principe Dobra",
          dp: 2
        },
        STN: {
          name: "Sao Tome & Principe Dobra",
          dp: 2
        },
        SVC: {
          name: "Salvadoran col\xF3n",
          dp: 2
        },
        SYP: {
          name: "Syrian pound",
          dp: 2
        },
        SZL: {
          name: "Swazi lilangeni",
          dp: 2
        },
        THB: {
          name: "Thai baht",
          dp: 2
        },
        TJS: {
          name: "Tajikistani somoni",
          dp: 2
        },
        TMT: {
          name: "Turkmenistan manat",
          dp: 2
        },
        TND: {
          name: "Tunisian dinar",
          dp: 3
        },
        TOP: {
          name: "Tongan pa\u02BBanga",
          dp: 2
        },
        TRY: {
          name: "Turkish lira",
          dp: 2
        },
        TTD: {
          name: "Trinidad and Tobago dollar",
          dp: 2
        },
        TWD: {
          name: "New Taiwan dollar",
          dp: 2
        },
        TZS: {
          name: "Tanzanian shilling",
          dp: 2
        },
        UAH: {
          name: "Ukrainian hryvnia",
          dp: 2
        },
        UGX: {
          name: "Ugandan shilling",
          dp: 0
        },
        USD: {
          name: "United States dollar",
          dp: 2
        },
        UYU: {
          name: "Uruguayan peso",
          dp: 2
        },
        UZS: {
          name: "Uzbekistan som",
          dp: 2
        },
        VEF: {
          name: "Venezuelan bol\xEDvar",
          dp: 2
        },
        VND: {
          name: "Vietnamese \u0111\u1ED3ng",
          dp: 0
        },
        VUV: {
          name: "Vanuatu vatu",
          dp: 0
        },
        WST: {
          name: "Samoan tala",
          dp: 2
        },
        XAF: {
          name: "CFA franc BEAC",
          dp: 0
        },
        XAG: {
          name: "Silver ounce",
          dp: 2
        },
        XAU: {
          name: "Gold ounce",
          dp: 2
        },
        XCD: {
          name: "East Caribbean dollar",
          dp: 2
        },
        XDR: {
          name: "Special drawing rights",
          dp: 2
        },
        XOF: {
          name: "CFA franc BCEAO",
          dp: 0
        },
        XPD: {
          name: "Palladium ounce",
          dp: 2
        },
        XPF: {
          name: "CFP franc (franc Pacifique)",
          dp: 0
        },
        XPT: {
          name: "Platinum ounce",
          dp: 2
        },
        YER: {
          name: "Yemeni rial",
          dp: 2
        },
        ZAR: {
          name: "South African rand",
          dp: 2
        },
        ZMK: {
          name: "Zambian kwacha",
          dp: 2
        },
        ZMW: {
          name: "Zambian kwacha",
          dp: 2
        },
        ZWL: {
          name: "Zimbabwean dollar",
          dp: 2
        }
      };
    }
  });

  // data/crypto.json
  var require_crypto = __commonJS({
    "data/crypto.json"(exports, module) {
      module.exports = {
        AAVE: {
          name: "Aave",
          dp: 8
        },
        ADA: {
          name: "Cardano",
          dp: 8
        },
        ALGO: {
          name: "Algorand",
          dp: 8
        },
        ALINK: {
          name: "ALINK",
          dp: 8
        },
        ALPHA: {
          name: "ALPHA",
          dp: 8
        },
        AMPL: {
          name: "AMPL",
          dp: 8
        },
        ATOM: {
          name: "Cosmos",
          dp: 8
        },
        AVAX: {
          name: "Avalanche",
          dp: 8
        },
        BAL: {
          name: "BAL",
          dp: 8
        },
        BAND: {
          name: "BAND",
          dp: 8
        },
        BAT: {
          name: "BAT",
          dp: 8
        },
        BCH: {
          name: "Bitcoin Cash",
          dp: 8
        },
        BNB: {
          name: "Binance Coin",
          dp: 8
        },
        BSV: {
          name: "BSV",
          dp: 8
        },
        BTC: {
          name: "Bitcoin",
          dp: 8
        },
        BTT: {
          name: "BTT",
          dp: 8
        },
        BUSD: {
          name: "Binance USD",
          dp: 8
        },
        CDAI: {
          name: "Compound Dai",
          dp: 8
        },
        CEL: {
          name: "CEL",
          dp: 8
        },
        CELO: {
          name: "CELO",
          dp: 8
        },
        CETH: {
          name: "Compound Ether",
          dp: 8
        },
        CHSB: {
          name: "CHSB",
          dp: 8
        },
        COMP: {
          name: "COMP",
          dp: 8
        },
        CRO: {
          name: "Crypto.com Chain",
          dp: 8
        },
        CRV: {
          name: "CRV",
          dp: 8
        },
        CUSDC: {
          name: "CUSDC",
          dp: 8
        },
        DAI: {
          name: "Dai",
          dp: 8
        },
        DASH: {
          name: "DASH",
          dp: 8
        },
        DCR: {
          name: "DCR",
          dp: 8
        },
        DGB: {
          name: "DGB",
          dp: 8
        },
        DOGE: {
          name: "Dogecoin",
          dp: 8
        },
        DOT: {
          name: "Polkadot",
          dp: 8
        },
        EGLD: {
          name: "Elrond",
          dp: 8
        },
        ENJ: {
          name: "ENJ",
          dp: 8
        },
        EOS: {
          name: "EOS",
          dp: 8
        },
        ETC: {
          name: "Ethereum Classic",
          dp: 8
        },
        ETH: {
          name: "Ethereum",
          dp: 8
        },
        FIL: {
          name: "FIL",
          dp: 8
        },
        FTM: {
          name: "Fantom",
          dp: 8
        },
        FTT: {
          name: "FTX Token",
          dp: 8
        },
        GRT: {
          name: "GRT",
          dp: 8
        },
        HBAR: {
          name: "Hedera HashGraph",
          dp: 8
        },
        HBTC: {
          name: "HBTC",
          dp: 8
        },
        HT: {
          name: "HT",
          dp: 8
        },
        HUSD: {
          name: "HUSD",
          dp: 8
        },
        ICX: {
          name: "ICX",
          dp: 8
        },
        IOST: {
          name: "IOST",
          dp: 8
        },
        KNC: {
          name: "KNC",
          dp: 8
        },
        KSM: {
          name: "KSM",
          dp: 8
        },
        LEO: {
          name: "LEO",
          dp: 8
        },
        LINK: {
          name: "Chainlink",
          dp: 8
        },
        LRC: {
          name: "LRC",
          dp: 8
        },
        LTC: {
          name: "Litecoin",
          dp: 8
        },
        LUNA: {
          name: "Terra",
          dp: 8
        },
        MDX: {
          name: "MDX",
          dp: 8
        },
        MIOTA: {
          name: "MIOTA",
          dp: 8
        },
        MKR: {
          name: "MKR",
          dp: 8
        },
        NANO: {
          name: "NANO",
          dp: 8
        },
        NEO: {
          name: "NEO",
          dp: 8
        },
        NEXO: {
          name: "NEXO",
          dp: 8
        },
        NXM: {
          name: "NXM",
          dp: 8
        },
        OKB: {
          name: "OKB",
          dp: 8
        },
        OMG: {
          name: "OMG",
          dp: 8
        },
        ONT: {
          name: "ONT",
          dp: 8
        },
        PAX: {
          name: "PAX",
          dp: 8
        },
        QNT: {
          name: "QNT",
          dp: 8
        },
        QTUM: {
          name: "QTUM",
          dp: 8
        },
        REN: {
          name: "REN",
          dp: 8
        },
        RENBTC: {
          name: "RENBTC",
          dp: 8
        },
        RSR: {
          name: "RSR",
          dp: 8
        },
        RUNE: {
          name: "RUNE",
          dp: 8
        },
        SC: {
          name: "SC",
          dp: 8
        },
        SNX: {
          name: "SNX",
          dp: 8
        },
        SOL: {
          name: "Solana",
          dp: 8
        },
        STX: {
          name: "STX",
          dp: 8
        },
        SUSHI: {
          name: "SUSHI",
          dp: 8
        },
        THETA: {
          name: "Theta Token",
          dp: 8
        },
        TRX: {
          name: "TRON",
          dp: 8
        },
        TUSD: {
          name: "TUSD",
          dp: 8
        },
        UMA: {
          name: "UMA",
          dp: 8
        },
        UNI: {
          name: "Uniswap",
          dp: 8
        },
        USDC: {
          name: "USDC",
          dp: 8
        },
        USDT: {
          name: "Tether USD",
          dp: 8
        },
        UST: {
          name: "UST",
          dp: 8
        },
        VET: {
          name: "VeChain",
          dp: 8
        },
        VGX: {
          name: "VGX",
          dp: 8
        },
        WAVES: {
          name: "WAVES",
          dp: 8
        },
        WBTC: {
          name: "Wrapped BTC",
          dp: 8
        },
        XEM: {
          name: "XEM",
          dp: 8
        },
        XLM: {
          name: "Stellar",
          dp: 8
        },
        XMR: {
          name: "Monero",
          dp: 8
        },
        XRP: {
          name: "XRP",
          dp: 8
        },
        XTZ: {
          name: "Tezos",
          dp: 8
        },
        XVG: {
          name: "XVG",
          dp: 8
        },
        YFI: {
          name: "YFI",
          dp: 8
        },
        ZEC: {
          name: "ZEC",
          dp: 8
        },
        ZEN: {
          name: "ZEN",
          dp: 8
        },
        ZIL: {
          name: "ZIL",
          dp: 8
        },
        ZRX: {
          name: "ZRX",
          dp: 8
        }
      };
    }
  });

  // node_modules/big.js/big.js
  var require_big = __commonJS({
    "node_modules/big.js/big.js"(exports, module) {
      (function(GLOBAL) {
        "use strict";
        var Big4, DP = 20, RM = 1, MAX_DP = 1e6, MAX_POWER = 1e6, NE = -7, PE = 21, STRICT = false, NAME = "[big.js] ", INVALID = NAME + "Invalid ", INVALID_DP = INVALID + "decimal places", INVALID_RM = INVALID + "rounding mode", DIV_BY_ZERO = NAME + "Division by zero", P = {}, UNDEFINED = void 0, NUMERIC = /^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
        function _Big_() {
          function Big5(n) {
            var x = this;
            if (!(x instanceof Big5)) return n === UNDEFINED ? _Big_() : new Big5(n);
            if (n instanceof Big5) {
              x.s = n.s;
              x.e = n.e;
              x.c = n.c.slice();
            } else {
              if (typeof n !== "string") {
                if (Big5.strict === true) {
                  throw TypeError(INVALID + "number");
                }
                n = n === 0 && 1 / n < 0 ? "-0" : String(n);
              }
              parse2(x, n);
            }
            x.constructor = Big5;
          }
          Big5.prototype = P;
          Big5.DP = DP;
          Big5.RM = RM;
          Big5.NE = NE;
          Big5.PE = PE;
          Big5.strict = STRICT;
          Big5.roundDown = 0;
          Big5.roundHalfUp = 1;
          Big5.roundHalfEven = 2;
          Big5.roundUp = 3;
          return Big5;
        }
        function parse2(x, n) {
          var e, i, nl;
          if (!NUMERIC.test(n)) {
            throw Error(INVALID + "number");
          }
          x.s = n.charAt(0) == "-" ? (n = n.slice(1), -1) : 1;
          if ((e = n.indexOf(".")) > -1) n = n.replace(".", "");
          if ((i = n.search(/e/i)) > 0) {
            if (e < 0) e = i;
            e += +n.slice(i + 1);
            n = n.substring(0, i);
          } else if (e < 0) {
            e = n.length;
          }
          nl = n.length;
          for (i = 0; i < nl && n.charAt(i) == "0"; ) ++i;
          if (i == nl) {
            x.c = [x.e = 0];
          } else {
            for (; nl > 0 && n.charAt(--nl) == "0"; ) ;
            x.e = e - i - 1;
            x.c = [];
            for (e = 0; i <= nl; ) x.c[e++] = +n.charAt(i++);
          }
          return x;
        }
        function round(x, sd, rm, more) {
          var xc = x.c;
          if (rm === UNDEFINED) rm = x.constructor.RM;
          if (rm !== 0 && rm !== 1 && rm !== 2 && rm !== 3) {
            throw Error(INVALID_RM);
          }
          if (sd < 1) {
            more = rm === 3 && (more || !!xc[0]) || sd === 0 && (rm === 1 && xc[0] >= 5 || rm === 2 && (xc[0] > 5 || xc[0] === 5 && (more || xc[1] !== UNDEFINED)));
            xc.length = 1;
            if (more) {
              x.e = x.e - sd + 1;
              xc[0] = 1;
            } else {
              xc[0] = x.e = 0;
            }
          } else if (sd < xc.length) {
            more = rm === 1 && xc[sd] >= 5 || rm === 2 && (xc[sd] > 5 || xc[sd] === 5 && (more || xc[sd + 1] !== UNDEFINED || xc[sd - 1] & 1)) || rm === 3 && (more || !!xc[0]);
            xc.length = sd--;
            if (more) {
              for (; ++xc[sd] > 9; ) {
                xc[sd] = 0;
                if (!sd--) {
                  ++x.e;
                  xc.unshift(1);
                }
              }
            }
            for (sd = xc.length; !xc[--sd]; ) xc.pop();
          }
          return x;
        }
        function stringify(x, doExponential, isNonzero) {
          var e = x.e, s = x.c.join(""), n = s.length;
          if (doExponential) {
            s = s.charAt(0) + (n > 1 ? "." + s.slice(1) : "") + (e < 0 ? "e" : "e+") + e;
          } else if (e < 0) {
            for (; ++e; ) s = "0" + s;
            s = "0." + s;
          } else if (e > 0) {
            if (++e > n) {
              for (e -= n; e--; ) s += "0";
            } else if (e < n) {
              s = s.slice(0, e) + "." + s.slice(e);
            }
          } else if (n > 1) {
            s = s.charAt(0) + "." + s.slice(1);
          }
          return x.s < 0 && isNonzero ? "-" + s : s;
        }
        P.abs = function() {
          var x = new this.constructor(this);
          x.s = 1;
          return x;
        };
        P.cmp = function(y) {
          var isneg, x = this, xc = x.c, yc = (y = new x.constructor(y)).c, i = x.s, j = y.s, k = x.e, l = y.e;
          if (!xc[0] || !yc[0]) return !xc[0] ? !yc[0] ? 0 : -j : i;
          if (i != j) return i;
          isneg = i < 0;
          if (k != l) return k > l ^ isneg ? 1 : -1;
          j = (k = xc.length) < (l = yc.length) ? k : l;
          for (i = -1; ++i < j; ) {
            if (xc[i] != yc[i]) return xc[i] > yc[i] ^ isneg ? 1 : -1;
          }
          return k == l ? 0 : k > l ^ isneg ? 1 : -1;
        };
        P.div = function(y) {
          var x = this, Big5 = x.constructor, a = x.c, b = (y = new Big5(y)).c, k = x.s == y.s ? 1 : -1, dp = Big5.DP;
          if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
            throw Error(INVALID_DP);
          }
          if (!b[0]) {
            throw Error(DIV_BY_ZERO);
          }
          if (!a[0]) {
            y.s = k;
            y.c = [y.e = 0];
            return y;
          }
          var bl, bt, n, cmp, ri, bz = b.slice(), ai = bl = b.length, al = a.length, r = a.slice(0, bl), rl = r.length, q = y, qc = q.c = [], qi = 0, p = dp + (q.e = x.e - y.e) + 1;
          q.s = k;
          k = p < 0 ? 0 : p;
          bz.unshift(0);
          for (; rl++ < bl; ) r.push(0);
          do {
            for (n = 0; n < 10; n++) {
              if (bl != (rl = r.length)) {
                cmp = bl > rl ? 1 : -1;
              } else {
                for (ri = -1, cmp = 0; ++ri < bl; ) {
                  if (b[ri] != r[ri]) {
                    cmp = b[ri] > r[ri] ? 1 : -1;
                    break;
                  }
                }
              }
              if (cmp < 0) {
                for (bt = rl == bl ? b : bz; rl; ) {
                  if (r[--rl] < bt[rl]) {
                    ri = rl;
                    for (; ri && !r[--ri]; ) r[ri] = 9;
                    --r[ri];
                    r[rl] += 10;
                  }
                  r[rl] -= bt[rl];
                }
                for (; !r[0]; ) r.shift();
              } else {
                break;
              }
            }
            qc[qi++] = cmp ? n : ++n;
            if (r[0] && cmp) r[rl] = a[ai] || 0;
            else r = [a[ai]];
          } while ((ai++ < al || r[0] !== UNDEFINED) && k--);
          if (!qc[0] && qi != 1) {
            qc.shift();
            q.e--;
            p--;
          }
          if (qi > p) round(q, p, Big5.RM, r[0] !== UNDEFINED);
          return q;
        };
        P.eq = function(y) {
          return this.cmp(y) === 0;
        };
        P.gt = function(y) {
          return this.cmp(y) > 0;
        };
        P.gte = function(y) {
          return this.cmp(y) > -1;
        };
        P.lt = function(y) {
          return this.cmp(y) < 0;
        };
        P.lte = function(y) {
          return this.cmp(y) < 1;
        };
        P.minus = P.sub = function(y) {
          var i, j, t, xlty, x = this, Big5 = x.constructor, a = x.s, b = (y = new Big5(y)).s;
          if (a != b) {
            y.s = -b;
            return x.plus(y);
          }
          var xc = x.c.slice(), xe = x.e, yc = y.c, ye = y.e;
          if (!xc[0] || !yc[0]) {
            if (yc[0]) {
              y.s = -b;
            } else if (xc[0]) {
              y = new Big5(x);
            } else {
              y.s = 1;
            }
            return y;
          }
          if (a = xe - ye) {
            if (xlty = a < 0) {
              a = -a;
              t = xc;
            } else {
              ye = xe;
              t = yc;
            }
            t.reverse();
            for (b = a; b--; ) t.push(0);
            t.reverse();
          } else {
            j = ((xlty = xc.length < yc.length) ? xc : yc).length;
            for (a = b = 0; b < j; b++) {
              if (xc[b] != yc[b]) {
                xlty = xc[b] < yc[b];
                break;
              }
            }
          }
          if (xlty) {
            t = xc;
            xc = yc;
            yc = t;
            y.s = -y.s;
          }
          if ((b = (j = yc.length) - (i = xc.length)) > 0) for (; b--; ) xc[i++] = 0;
          for (b = i; j > a; ) {
            if (xc[--j] < yc[j]) {
              for (i = j; i && !xc[--i]; ) xc[i] = 9;
              --xc[i];
              xc[j] += 10;
            }
            xc[j] -= yc[j];
          }
          for (; xc[--b] === 0; ) xc.pop();
          for (; xc[0] === 0; ) {
            xc.shift();
            --ye;
          }
          if (!xc[0]) {
            y.s = 1;
            xc = [ye = 0];
          }
          y.c = xc;
          y.e = ye;
          return y;
        };
        P.mod = function(y) {
          var ygtx, x = this, Big5 = x.constructor, a = x.s, b = (y = new Big5(y)).s;
          if (!y.c[0]) {
            throw Error(DIV_BY_ZERO);
          }
          x.s = y.s = 1;
          ygtx = y.cmp(x) == 1;
          x.s = a;
          y.s = b;
          if (ygtx) return new Big5(x);
          a = Big5.DP;
          b = Big5.RM;
          Big5.DP = Big5.RM = 0;
          x = x.div(y);
          Big5.DP = a;
          Big5.RM = b;
          return this.minus(x.times(y));
        };
        P.plus = P.add = function(y) {
          var e, k, t, x = this, Big5 = x.constructor;
          y = new Big5(y);
          if (x.s != y.s) {
            y.s = -y.s;
            return x.minus(y);
          }
          var xe = x.e, xc = x.c, ye = y.e, yc = y.c;
          if (!xc[0] || !yc[0]) {
            if (!yc[0]) {
              if (xc[0]) {
                y = new Big5(x);
              } else {
                y.s = x.s;
              }
            }
            return y;
          }
          xc = xc.slice();
          if (e = xe - ye) {
            if (e > 0) {
              ye = xe;
              t = yc;
            } else {
              e = -e;
              t = xc;
            }
            t.reverse();
            for (; e--; ) t.push(0);
            t.reverse();
          }
          if (xc.length - yc.length < 0) {
            t = yc;
            yc = xc;
            xc = t;
          }
          e = yc.length;
          for (k = 0; e; xc[e] %= 10) k = (xc[--e] = xc[e] + yc[e] + k) / 10 | 0;
          if (k) {
            xc.unshift(k);
            ++ye;
          }
          for (e = xc.length; xc[--e] === 0; ) xc.pop();
          y.c = xc;
          y.e = ye;
          return y;
        };
        P.pow = function(n) {
          var x = this, one = new x.constructor("1"), y = one, isneg = n < 0;
          if (n !== ~~n || n < -MAX_POWER || n > MAX_POWER) {
            throw Error(INVALID + "exponent");
          }
          if (isneg) n = -n;
          for (; ; ) {
            if (n & 1) y = y.times(x);
            n >>= 1;
            if (!n) break;
            x = x.times(x);
          }
          return isneg ? one.div(y) : y;
        };
        P.prec = function(sd, rm) {
          if (sd !== ~~sd || sd < 1 || sd > MAX_DP) {
            throw Error(INVALID + "precision");
          }
          return round(new this.constructor(this), sd, rm);
        };
        P.round = function(dp, rm) {
          if (dp === UNDEFINED) dp = 0;
          else if (dp !== ~~dp || dp < -MAX_DP || dp > MAX_DP) {
            throw Error(INVALID_DP);
          }
          return round(new this.constructor(this), dp + this.e + 1, rm);
        };
        P.sqrt = function() {
          var r, c, t, x = this, Big5 = x.constructor, s = x.s, e = x.e, half = new Big5("0.5");
          if (!x.c[0]) return new Big5(x);
          if (s < 0) {
            throw Error(NAME + "No square root");
          }
          s = Math.sqrt(x + "");
          if (s === 0 || s === 1 / 0) {
            c = x.c.join("");
            if (!(c.length + e & 1)) c += "0";
            s = Math.sqrt(c);
            e = ((e + 1) / 2 | 0) - (e < 0 || e & 1);
            r = new Big5((s == 1 / 0 ? "5e" : (s = s.toExponential()).slice(0, s.indexOf("e") + 1)) + e);
          } else {
            r = new Big5(s + "");
          }
          e = r.e + (Big5.DP += 4);
          do {
            t = r;
            r = half.times(t.plus(x.div(t)));
          } while (t.c.slice(0, e).join("") !== r.c.slice(0, e).join(""));
          return round(r, (Big5.DP -= 4) + r.e + 1, Big5.RM);
        };
        P.times = P.mul = function(y) {
          var c, x = this, Big5 = x.constructor, xc = x.c, yc = (y = new Big5(y)).c, a = xc.length, b = yc.length, i = x.e, j = y.e;
          y.s = x.s == y.s ? 1 : -1;
          if (!xc[0] || !yc[0]) {
            y.c = [y.e = 0];
            return y;
          }
          y.e = i + j;
          if (a < b) {
            c = xc;
            xc = yc;
            yc = c;
            j = a;
            a = b;
            b = j;
          }
          for (c = new Array(j = a + b); j--; ) c[j] = 0;
          for (i = b; i--; ) {
            b = 0;
            for (j = a + i; j > i; ) {
              b = c[j] + yc[i] * xc[j - i - 1] + b;
              c[j--] = b % 10;
              b = b / 10 | 0;
            }
            c[j] = b;
          }
          if (b) ++y.e;
          else c.shift();
          for (i = c.length; !c[--i]; ) c.pop();
          y.c = c;
          return y;
        };
        P.toExponential = function(dp, rm) {
          var x = this, n = x.c[0];
          if (dp !== UNDEFINED) {
            if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
              throw Error(INVALID_DP);
            }
            x = round(new x.constructor(x), ++dp, rm);
            for (; x.c.length < dp; ) x.c.push(0);
          }
          return stringify(x, true, !!n);
        };
        P.toFixed = function(dp, rm) {
          var x = this, n = x.c[0];
          if (dp !== UNDEFINED) {
            if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
              throw Error(INVALID_DP);
            }
            x = round(new x.constructor(x), dp + x.e + 1, rm);
            for (dp = dp + x.e + 1; x.c.length < dp; ) x.c.push(0);
          }
          return stringify(x, false, !!n);
        };
        P.toJSON = P.toString = function() {
          var x = this, Big5 = x.constructor;
          return stringify(x, x.e <= Big5.NE || x.e >= Big5.PE, !!x.c[0]);
        };
        P.toNumber = function() {
          var n = Number(stringify(this, true, true));
          if (this.constructor.strict === true && !this.eq(n.toString())) {
            throw Error(NAME + "Imprecise conversion");
          }
          return n;
        };
        P.toPrecision = function(sd, rm) {
          var x = this, Big5 = x.constructor, n = x.c[0];
          if (sd !== UNDEFINED) {
            if (sd !== ~~sd || sd < 1 || sd > MAX_DP) {
              throw Error(INVALID + "precision");
            }
            x = round(new Big5(x), sd, rm);
            for (; x.c.length < sd; ) x.c.push(0);
          }
          return stringify(x, sd <= x.e || x.e <= Big5.NE || x.e >= Big5.PE, !!n);
        };
        P.valueOf = function() {
          var x = this, Big5 = x.constructor;
          if (Big5.strict === true) {
            throw Error(NAME + "valueOf disallowed");
          }
          return stringify(x, x.e <= Big5.NE || x.e >= Big5.PE, true);
        };
        Big4 = _Big_();
        Big4["default"] = Big4.Big = Big4;
        if (typeof define === "function" && define.amd) {
          define(function() {
            return Big4;
          });
        } else if (typeof module !== "undefined" && module.exports) {
          module.exports = Big4;
        } else {
          GLOBAL.Big = Big4;
        }
      })(exports);
    }
  });

  // currencies.ts
  var currencies = require_currencies();
  var cryptoCurrencies = require_crypto();
  var currenciesList = new Set(Object.keys(currencies).concat(Object.keys(cryptoCurrencies)));
  var currencySignsToCode = /* @__PURE__ */ new Map();
  currencySignsToCode.set("$", "USD");
  currencySignsToCode.set("\uFF04", "USD");
  currencySignsToCode.set("\uFE69", "USD");
  currencySignsToCode.set("\u20BD", "RUB");
  currencySignsToCode.set("\u20AC", "EUR");
  currencySignsToCode.set("\xA3", "GBP");
  currencySignsToCode.set("\u0E3F", "THB");
  currencySignsToCode.set("\xA5", "JPY");
  currencySignsToCode.set("\u20A3", "FRF");
  currencySignsToCode.set("\u20A9", "KRW");
  var currencySigns = new Set(currencySignsToCode.keys());
  var currencyWordsToCode = [
    [/^dollars?$/i, "USD"],
    [/^ro?ubl(es?)?$/i, "RUB"],
    [/^euros?$/i, "EUR"],
    [/^baht$/i, "THB"],
    [/^bitcoins?$/i, "BTC"],
    [/^руб(л(ь|и|ей|ях?|ями?)?)?$/i, "RUB"],
    [/^доллар(ы|ов|ами?|ах)?$/i, "USD"],
    [/^бат(ах)?$/i, "THB"],
    [/^битко[йи]н(ы|ами?|ов|ах)?$/i, "BTC"]
  ];
  function findCurrencyCodeByWord(word2) {
    for (let [r, code] of currencyWordsToCode) {
      if (r.test(word2)) return code;
    }
    return void 0;
  }
  function findCurrencyCode(word2) {
    word2 = word2.toUpperCase();
    let code = currencySignsToCode.get(word2);
    if (code) return code;
    code = findCurrencyCodeByWord(word2);
    if (code) return code;
    if (currenciesList.has(word2)) return word2;
    return void 0;
  }
  function findCurrencyInfo(code) {
    return currencies[code] || cryptoCurrencies[code] || void 0;
  }

  // datetime/engine.ts
  var import_big2 = __toESM(require_big());

  // results.ts
  var Nothing = class {
    constructor() {
      this.kind = "nil";
    }
  };
  var Numbr = class {
    constructor(value, currency) {
      this.value = value;
      this.currency = currency;
      this.kind = "numbr";
      if (currency?.toUpperCase() != currency) {
        throw new Error(`The currency ${currency} is in lowercase!`);
      }
    }
    get hasCurrency() {
      return this.currency != void 0;
    }
  };
  var Percent = class {
    constructor(value) {
      this.value = value;
      this.kind = "percent";
    }
  };
  var Header = class {
    constructor(title) {
      this.title = title;
      this.kind = "header";
    }
  };

  // operators.ts
  var operators = {
    addition: /* @__PURE__ */ new Set(["+", "-", "\u2212"]),
    multiplication: /* @__PURE__ */ new Set(["*", "x", "\u0445", "\xD7", "/", "%"]),
    into: /* @__PURE__ */ new Set(["in", "to", "\u0432"]),
    of: /* @__PURE__ */ new Set(["of", "\u043E\u0442"]),
    aggregate: /* @__PURE__ */ new Set([
      "sum",
      "total",
      "avg",
      "average",
      "mean",
      "count",
      "min",
      "minimum",
      "max",
      "maximum",
      "median"
    ])
  };
  var aggregateKinds = {
    sum: "sum",
    total: "sum",
    avg: "avg",
    average: "avg",
    mean: "avg",
    count: "count",
    min: "min",
    minimum: "min",
    max: "max",
    maximum: "max",
    median: "median"
  };
  var functions = /* @__PURE__ */ new Set(["sqrt", "abs", "round", "floor", "ceil", "trunc"]);
  var constants = {
    pi: "3.141592653589793"
  };
  var allOperators = /* @__PURE__ */ new Set();
  for (let s of Object.values(operators))
    for (let op of s)
      allOperators.add(op);
  var referencePattern = /^(prev|previous|line)(\d*)$/i;

  // shared.ts
  function findDescriptionColon(chars) {
    for (let i = 0; i < chars.length; i++) {
      if (chars[i] != ":") continue;
      let prev = chars[i - 1];
      let next = chars[i + 1];
      if (isDigit(prev) && isDigit(next)) continue;
      return i;
    }
    return -1;
  }
  function findCommentStart(chars) {
    for (let i = 0; i < chars.length - 1; i++) {
      if (chars[i] == "/" && chars[i + 1] == "/") return i;
    }
    return -1;
  }
  function isDigit(ch) {
    return ch != void 0 && ch >= "0" && ch <= "9";
  }
  function isReferenceWord(word2) {
    return referencePattern.test(word2);
  }
  function resolveReference(word2, answers, line2) {
    let m = referencePattern.exec(word2);
    if (!m) throw new Error(`Unknown reference "${word2}".`);
    let base = m[1].toLowerCase();
    let n = m[2] == "" ? 1 : parseInt(m[2], 10);
    if (base == "line") {
      if (m[2] == "") throw new Error("Use lineN, e.g. line3, to reference a line.");
      if (n < 1 || n > line2) {
        throw new Error(`line${n} must reference a line above the current one (line ${line2 + 1}).`);
      }
      return valueOf(answers[n - 1], `line${n}`);
    }
    if (n < 1) throw new Error("prev must be followed by a positive number.");
    let remaining = n;
    for (let i = line2 - 1; i >= 0; i--) {
      let a = answers[i];
      if (a == void 0 || a instanceof Nothing || a instanceof Header) continue;
      remaining--;
      if (remaining == 0) return a;
    }
    throw new Error(`There is no result ${n} line${n == 1 ? "" : "s"} above.`);
  }
  function valueOf(result, name) {
    if (result == void 0 || result instanceof Nothing || result instanceof Header) {
      throw new Error(`${name} has no value.`);
    }
    return result;
  }

  // nodes.ts
  var import_big = __toESM(require_big());

  // apply.ts
  function apply(op, x, y, rates) {
    if (x.currency == void 0 || y.currency == void 0) {
      return new Numbr(op(x.value, y.value), y.currency || x.currency);
    }
    if (x.currency == y.currency) {
      return new Numbr(op(x.value, y.value), y.currency);
    }
    if (rates[x.currency] == void 0 || rates[y.currency] == void 0) {
      throw new Error(`No currency rates for ${x.currency}/${y.currency}.`);
    }
    return new Numbr(op(x.value.mul(rates[x.currency]).div(rates[y.currency]), y.value), y.currency);
  }

  // nodes.ts
  function createContext(partial = {}) {
    return {
      rates: partial.rates || {},
      answers: partial.answers || [],
      line: partial.line || 0,
      vars: partial.vars || /* @__PURE__ */ new Map(),
      aggregateLines: partial.aggregateLines || /* @__PURE__ */ new Set()
    };
  }
  var Currency = class {
    constructor(token) {
      this.token = token;
      this.kind = "currency";
    }
    evaluate(ctx) {
      return new Nothing();
    }
    toCurrencyCode() {
      return findCurrencyCode(this.token.value);
    }
    highlight() {
      let name;
      let code = this.toCurrencyCode();
      if (code) {
        name = findCurrencyInfo(code)?.name;
      }
      let markup = [];
      markup.push([this.token.start, this.token.end, "currency", name]);
      return markup;
    }
    toString() {
      return this.toCurrencyCode() || "???";
    }
  };
  var Nil = class {
    constructor() {
      this.kind = "nil";
    }
    evaluate(ctx) {
      return new Nothing();
    }
    highlight() {
      return [];
    }
    toString() {
      return "nil";
    }
  };
  var Value = class {
    constructor(value, currency) {
      this.value = value;
      this.currency = currency;
      this.kind = "value";
    }
    evaluate(ctx) {
      let s = this.value.value;
      let multiplier = 1;
      if (/k$/.test(s)) multiplier = 1e3;
      if (/M$/.test(s)) multiplier = 1e6;
      if (s == "\u{1F4AF}") s = "100";
      if (constants[s.toLowerCase()] != void 0) s = constants[s.toLowerCase()];
      s = s.replace(/[\s,'_]/g, "").replace(/k$/, "").replace(/M$/, "");
      return new Numbr((0, import_big.default)(s).mul(multiplier), this.currency?.toCurrencyCode());
    }
    highlight() {
      let markup = [];
      markup.push([this.value.start, this.value.end, "number"]);
      markup.push(...this.currency?.highlight() || []);
      return markup;
    }
    toString() {
      return this.value.value + (this.currency?.toString() || "");
    }
  };
  var Percentage = class {
    constructor(value) {
      this.value = value;
      this.kind = "percentage";
    }
    evaluate(ctx) {
      let s = this.value.value.substring(0, this.value.value.length - 1);
      return new Percent((0, import_big.default)(s));
    }
    highlight() {
      let markup = [];
      markup.push([this.value.start, this.value.end - 1, "number"]);
      markup.push([this.value.end - 1, this.value.end, "operator"]);
      return markup;
    }
    toString() {
      return this.value.value;
    }
  };
  var Aggregate = class {
    constructor(token) {
      this.token = token;
      this.kind = "aggregate";
    }
    get name() {
      return aggregateKinds[this.token.value.toLowerCase()] || "sum";
    }
    /** Collects the numeric results above this line, up to the nearest header. */
    collect(ctx) {
      let values = [];
      for (let i = ctx.line - 1; i >= 0; i--) {
        let a = ctx.answers[i];
        if (a instanceof Header) break;
        if (ctx.aggregateLines.has(i)) continue;
        if (a instanceof Numbr) values.push(a);
      }
      return values.reverse();
    }
    evaluate(ctx) {
      let values = this.collect(ctx);
      let rates = ctx.rates;
      let name = this.name;
      if (name == "count") {
        return new Numbr((0, import_big.default)(values.length));
      }
      if (values.length == 0) {
        return new Nothing();
      }
      let sum = values.reduce((acc, v) => apply((x, y) => x.add(y), acc, v, rates), new Numbr((0, import_big.default)(0)));
      switch (name) {
        case "sum":
          return sum;
        case "avg":
          return new Numbr(sum.value.div(values.length), sum.currency);
        case "min":
          return values.reduce((acc, v) => apply((x, y) => x.lt(y) ? x : y, acc, v, rates));
        case "max":
          return values.reduce((acc, v) => apply((x, y) => x.gt(y) ? x : y, acc, v, rates));
        case "median": {
          let last = values[values.length - 1];
          let converted = values.map((v) => apply((x, _y) => x, v, last, rates).value).sort((a, b) => a.cmp(b));
          let mid = Math.floor(converted.length / 2);
          let median = converted.length % 2 == 1 ? converted[mid] : converted[mid - 1].add(converted[mid]).div(2);
          return new Numbr(median, last.currency);
        }
      }
      return new Nothing();
    }
    highlight() {
      let markup = [];
      markup.push([this.token.start, this.token.end, "operator"]);
      return markup;
    }
    toString() {
      return this.token.value;
    }
  };
  var FunctionCall = class {
    constructor(name, arg) {
      this.name = name;
      this.arg = arg;
      this.kind = "function";
    }
    evaluate(ctx) {
      let a = this.arg.evaluate(ctx);
      let fn = this.name.value.toLowerCase();
      let compute = (v) => {
        switch (fn) {
          case "sqrt":
            if (v.lt(0)) throw new Error("sqrt of a negative number.");
            return v.sqrt();
          case "abs":
            return v.abs();
          case "round":
            return v.round(0, import_big.default.roundHalfUp);
          case "floor":
            return v.round(0, import_big.default.roundDown);
          case "ceil":
            return v.round(0, import_big.default.roundUp);
          case "trunc":
            return v.round(0, 0);
        }
        throw new Error(`Unknown function ${fn}.`);
      };
      if (a instanceof Numbr) {
        return new Numbr(compute(a.value), a.currency);
      }
      if (a instanceof Percent) {
        return new Percent(compute(a.value));
      }
      return new Nothing();
    }
    highlight() {
      let markup = [];
      markup.push([this.name.start, this.name.end, "function"]);
      markup.push(...this.arg.highlight());
      return markup;
    }
    toString() {
      return `${this.name.value}(${this.arg.toString()})`;
    }
  };
  var Unary = class {
    constructor(op, node) {
      this.op = op;
      this.node = node;
      this.kind = "unary";
    }
    evaluate(ctx) {
      let v = this.node.evaluate(ctx);
      if (this.op.value == "-" || this.op.value == "\u2212") {
        if (v instanceof Numbr) {
          return new Numbr(v.value.mul(-1), v.currency);
        }
        if (v instanceof Percent) {
          return new Percent(v.value.mul(-1));
        }
      }
      return v;
    }
    highlight() {
      let markup = [];
      markup.push([this.op.start, this.op.end, "operator"]);
      markup.push(...this.node.highlight());
      return markup;
    }
    toString() {
      return `${this.op.value}(${this.node.toString()})`;
    }
  };
  var Binary = class {
    constructor(op, left, right) {
      this.op = op;
      this.left = left;
      this.right = right;
      this.kind = "binary";
    }
    evaluate(ctx) {
      let rates = ctx.rates;
      let a = this.left.evaluate(ctx);
      let b = this.right.evaluate(ctx);
      if (b instanceof Nothing) {
        return a;
      }
      switch (this.op.value) {
        case "+":
          if (a instanceof Numbr && b instanceof Numbr) {
            return apply((x, y) => x.add(y), a, b, rates);
          }
          if (a instanceof Numbr && b instanceof Percent) {
            return new Numbr(a.value.mul((0, import_big.default)(1).add(b.value.div(100))), a.currency);
          }
          if (a instanceof Percent && b instanceof Percent) {
            return new Percent(a.value.add(b.value));
          }
          if (a instanceof Percent && b instanceof Numbr) {
            return new Nothing();
          }
          break;
        case "-":
        case "\u2212":
          if (a instanceof Numbr && b instanceof Numbr) {
            return apply((x, y) => x.minus(y), a, b, rates);
          }
          if (a instanceof Numbr && b instanceof Percent) {
            return new Numbr(a.value.mul((0, import_big.default)(1).minus(b.value.div(100))), a.currency);
          }
          if (a instanceof Percent && b instanceof Numbr) {
            return new Nothing();
          }
          if (a instanceof Percent && b instanceof Percent) {
            return new Percent(a.value.minus(b.value));
          }
          break;
        case "*":
        case "x":
        case "\u0445":
        case "\xD7":
          if (a instanceof Numbr && b instanceof Numbr) {
            return apply((x, y) => x.mul(y), a, b, rates);
          }
          if (a instanceof Numbr && b instanceof Percent) {
            return new Numbr(a.value.mul(b.value).div(100), a.currency);
          }
          if (a instanceof Percent && b instanceof Numbr) {
            return new Percent(a.value.mul(b.value));
          }
          if (a instanceof Percent && b instanceof Percent) {
            return new Percent(a.value.mul(b.value));
          }
          break;
        case "/":
          if (a instanceof Numbr && b instanceof Numbr) {
            let c = apply((x, y) => x.div(y), a, b, rates);
            if (a.hasCurrency && b.hasCurrency) {
              c.currency = void 0;
            }
            return c;
          }
          if (a instanceof Numbr && b instanceof Percent) {
            return new Nothing();
          }
          if (a instanceof Percent && b instanceof Numbr) {
            return new Percent(a.value.div(b.value));
          }
          if (a instanceof Percent && b instanceof Percent) {
            return new Percent(a.value.div(b.value));
          }
          break;
        case "%":
          if (a instanceof Numbr && b instanceof Numbr) {
            return apply((x, y) => x.mod(y), a, b, rates);
          }
          if (a instanceof Numbr && b instanceof Percent) {
            return new Nothing();
          }
          if (a instanceof Percent && b instanceof Numbr) {
            return new Nothing();
          }
          if (a instanceof Percent && b instanceof Percent) {
            return new Percent(a.value.mod(b.value));
          }
          break;
        case "^":
          if (a instanceof Numbr && b instanceof Numbr) {
            return apply((x, y) => x.pow(+y), a, b, rates);
          }
          if (a instanceof Numbr && b instanceof Percent) {
            return new Nothing();
          }
          if (a instanceof Percent && b instanceof Numbr) {
            return new Nothing();
          }
          if (a instanceof Percent && b instanceof Percent) {
            return new Percent(a.value.pow(+b.value));
          }
          break;
      }
      return new Nothing();
    }
    highlight() {
      let markup = [];
      markup.push([this.op.start, this.op.end, "operator"]);
      markup.push(...this.left.highlight());
      markup.push(...this.right.highlight());
      return markup;
    }
    toString() {
      return `(${this.left.toString()} ${this.op.value} ${this.right.toString()})`;
    }
  };
  var Conversion = class {
    constructor(op, node, currency) {
      this.op = op;
      this.node = node;
      this.currency = currency;
      this.kind = "conversion";
    }
    evaluate(ctx) {
      let rates = ctx.rates;
      let a = this.node.evaluate(ctx);
      let currencyCode = this.currency.toCurrencyCode();
      if (a instanceof Numbr) {
        if (a.currency == void 0) {
          return new Numbr(a.value, currencyCode);
        }
        if (currencyCode == void 0) {
          return a;
        }
        if (rates[a.currency] == void 0 || rates[currencyCode] == void 0) {
          return a;
        }
        return new Numbr(a.value.mul(rates[a.currency]).div(rates[currencyCode]), currencyCode);
      }
      if (a instanceof Percent) {
        return new Percent(a.value);
      }
      return new Nothing();
    }
    highlight() {
      let markup = [];
      if (this.op) markup.push([this.op.start, this.op.end, "operator"]);
      markup.push(...this.node.highlight());
      markup.push(...this.currency.highlight());
      return markup;
    }
    toString() {
      return `(${this.node.toString()} ${this.op?.value} ${this.currency.toString()})`;
    }
  };
  var Fraction = class {
    constructor(op, left, right) {
      this.op = op;
      this.left = left;
      this.right = right;
      this.kind = "fraction";
    }
    evaluate(ctx) {
      let a = this.left.evaluate(ctx);
      let b = this.right.evaluate(ctx);
      if (a instanceof Numbr && b instanceof Numbr) {
        return new Numbr(b.value.mul(a.value).div(100), b.currency);
      }
      if (a instanceof Percent && b instanceof Numbr) {
        return new Numbr(b.value.mul(a.value).div(100), b.currency);
      }
      if (a instanceof Percent && b instanceof Percent) {
        return new Percent(b.value.mul(a.value).div(100));
      }
      return new Nothing();
    }
    highlight() {
      let markup = [];
      markup.push([this.op.start, this.op.end, "operator"]);
      markup.push(...this.left.highlight());
      markup.push(...this.right.highlight());
      return markup;
    }
    toString() {
      return `(${this.left.toString()} ${this.op.value} ${this.right.toString()})`;
    }
  };
  var Assignment = class {
    constructor(op, variable, node) {
      this.op = op;
      this.variable = variable;
      this.node = node;
      this.kind = "assignment";
    }
    evaluate(ctx) {
      let a = this.node.evaluate(ctx);
      ctx.vars.set(tokenToVariableName(this.variable), a);
      return a;
    }
    highlight() {
      let markup = [];
      markup.push([this.variable.start, this.variable.end, "variable"]);
      markup.push([this.op.start, this.op.end, "operator"]);
      markup.push(...this.node.highlight());
      return markup;
    }
    toString() {
      return `(${this.variable.value} ${this.op.value} ${this.node.toString()})`;
    }
  };
  var Variable = class {
    constructor(token) {
      this.token = token;
      this.kind = "variable";
    }
    evaluate(ctx) {
      let result = ctx.vars.get(tokenToVariableName(this.token));
      if (result == void 0) {
        throw new Error(`Variable "${this.token.value}" is not defined yet.`);
      }
      return result;
    }
    highlight() {
      let markup = [];
      markup.push([this.token.start, this.token.end, "variable"]);
      return markup;
    }
    toString() {
      return this.token.value;
    }
  };
  var Reference = class {
    constructor(token) {
      this.token = token;
      this.kind = "reference";
    }
    evaluate(ctx) {
      return resolveReference(this.token.value, ctx.answers, ctx.line);
    }
    highlight() {
      let markup = [];
      markup.push([this.token.start, this.token.end, "reference"]);
      return markup;
    }
    toString() {
      return this.token.value;
    }
  };

  // parser/variables.ts
  function tokenToVariableName(t) {
    return t.value.toLowerCase();
  }
  function findVars(code, vars) {
    let map = /* @__PURE__ */ new Map();
    if (vars.length == 0) return map;
    vars.sort((a, b) => b.length - a.length);
    let regex = new RegExp(vars.join("|"), "ig");
    let matches = code.matchAll(regex);
    for (let m of matches) {
      if (m.index != void 0) map.set(m.index, m.index + m[0].length);
    }
    return map;
  }

  // datetime/values.ts
  var SECONDS_PER_MINUTE = 60;
  var SECONDS_PER_HOUR = 3600;
  var SECONDS_PER_DAY = 86400;
  var SECONDS_PER_WEEK = 7 * SECONDS_PER_DAY;
  var DateValue = class _DateValue {
    constructor(year, month2, day) {
      this.year = year;
      this.month = month2;
      this.day = day;
      this.kind = "date";
    }
    /** Days since the Unix epoch, computed in UTC so DST never interferes. */
    get epochDays() {
      return Math.round(Date.UTC(this.year, this.month - 1, this.day) / 1e3 / SECONDS_PER_DAY);
    }
    /** 0 = Sunday … 6 = Saturday. */
    get weekday() {
      return new Date(Date.UTC(this.year, this.month - 1, this.day)).getUTCDay();
    }
    static fromEpochDays(days) {
      let d = new Date(days * SECONDS_PER_DAY * 1e3);
      return new _DateValue(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
    }
    static fromDate(d) {
      return new _DateValue(d.getFullYear(), d.getMonth() + 1, d.getDate());
    }
    addMonths(months) {
      let total = this.year * 12 + (this.month - 1) + months;
      let year = Math.floor(total / 12);
      let month2 = total - year * 12 + 1;
      let day = Math.min(this.day, daysInMonth(year, month2));
      return new _DateValue(year, month2, day);
    }
    addDays(days) {
      return _DateValue.fromEpochDays(this.epochDays + days);
    }
    withTime(seconds) {
      return new DateTimeValue(this.year, this.month, this.day, seconds);
    }
  };
  var TimeValue = class _TimeValue {
    constructor(seconds, dayOffset = 0) {
      this.seconds = seconds;
      this.dayOffset = dayOffset;
      this.kind = "time";
    }
    static fromDate(d) {
      return new _TimeValue(d.getHours() * SECONDS_PER_HOUR + d.getMinutes() * SECONDS_PER_MINUTE + d.getSeconds());
    }
    static normalized(seconds) {
      let dayOffset = Math.floor(seconds / SECONDS_PER_DAY);
      return new _TimeValue(seconds - dayOffset * SECONDS_PER_DAY, dayOffset);
    }
  };
  var DateTimeValue = class _DateTimeValue {
    constructor(year, month2, day, seconds) {
      this.year = year;
      this.month = month2;
      this.day = day;
      this.seconds = seconds;
      this.kind = "datetime";
    }
    get date() {
      return new DateValue(this.year, this.month, this.day);
    }
    get time() {
      return new TimeValue(this.seconds);
    }
    /** Seconds since the Unix epoch (UTC arithmetic, DST-free). */
    get epochSeconds() {
      return this.date.epochDays * SECONDS_PER_DAY + this.seconds;
    }
    static fromEpochSeconds(seconds) {
      let days = Math.floor(seconds / SECONDS_PER_DAY);
      let date = DateValue.fromEpochDays(days);
      return date.withTime(seconds - days * SECONDS_PER_DAY);
    }
    static fromDate(d) {
      return DateValue.fromDate(d).withTime(TimeValue.fromDate(d).seconds);
    }
    addMonths(months) {
      return this.date.addMonths(months).withTime(this.seconds);
    }
    addSeconds(seconds) {
      return _DateTimeValue.fromEpochSeconds(this.epochSeconds + seconds);
    }
  };
  var unitSeconds = {
    second: 1,
    minute: SECONDS_PER_MINUTE,
    hour: SECONDS_PER_HOUR,
    day: SECONDS_PER_DAY,
    week: SECONDS_PER_WEEK
  };
  var AVERAGE_DAYS_PER_MONTH = 30.436875;
  var AVERAGE_DAYS_PER_YEAR = 365.2425;
  var Duration = class _Duration {
    constructor(months, seconds, unit2) {
      this.months = months;
      this.seconds = seconds;
      this.unit = unit2;
      this.kind = "duration";
    }
    static of(amount, unit2) {
      if (unit2 == "month") return new _Duration(amount, 0);
      if (unit2 == "year") return new _Duration(amount * 12, 0);
      return new _Duration(0, amount * unitSeconds[unit2]);
    }
    get isZero() {
      return this.months == 0 && this.seconds == 0;
    }
    /** True when the span is a whole number of days (no hours/minutes/seconds). */
    get isWholeDays() {
      return this.seconds % SECONDS_PER_DAY == 0;
    }
    add(other) {
      return new _Duration(this.months + other.months, this.seconds + other.seconds, this.unit || other.unit);
    }
    negate() {
      return new _Duration(-this.months, -this.seconds, this.unit);
    }
    scale(factor) {
      return new _Duration(this.months * factor, this.seconds * factor, this.unit);
    }
    /** Approximate total in seconds, using average month length. */
    get approximateSeconds() {
      return this.months * AVERAGE_DAYS_PER_MONTH * SECONDS_PER_DAY + this.seconds;
    }
    /** Amount expressed in `unit` (approximate for months/years when seconds are involved and vice versa). */
    amountIn(unit2) {
      if (unit2 == "month") {
        return this.months + this.seconds / (AVERAGE_DAYS_PER_MONTH * SECONDS_PER_DAY);
      }
      if (unit2 == "year") {
        return this.months / 12 + this.seconds / (AVERAGE_DAYS_PER_YEAR * SECONDS_PER_DAY);
      }
      return this.approximateSeconds / unitSeconds[unit2];
    }
    withUnit(unit2) {
      return new _Duration(this.months, this.seconds, unit2);
    }
  };
  function daysInMonth(year, month2) {
    return new Date(Date.UTC(year, month2, 0)).getUTCDate();
  }
  function isValidDate(year, month2, day) {
    return month2 >= 1 && month2 <= 12 && day >= 1 && day <= daysInMonth(year, month2);
  }

  // datetime/lex.ts
  var unitAliases = {};
  function unit(unit2, ...aliases) {
    for (let a of aliases) unitAliases[a] = unit2;
  }
  unit("second", "s", "sec", "secs", "second", "seconds", "seg", "segs", "segundo", "segundos");
  unit("minute", "m", "min", "mins", "minute", "minutes", "minuto", "minutos");
  unit("hour", "h", "hr", "hrs", "hour", "hours", "hora", "horas");
  unit("day", "d", "day", "days", "dia", "dias");
  unit("week", "w", "wk", "wks", "week", "weeks", "semana", "semanas");
  unit("month", "mo", "mos", "month", "months", "mes", "m\xEAs", "meses");
  unit("year", "y", "yr", "yrs", "year", "years", "ano", "anos");
  function unitOf(word2) {
    return unitAliases[word2.toLowerCase()];
  }
  var monthNames = {};
  function month(n, ...names) {
    for (let name of names) monthNames[name] = n;
  }
  month(1, "jan", "january", "janeiro");
  month(2, "feb", "february", "fev", "fevereiro");
  month(3, "mar", "march", "mar\xE7o", "marco");
  month(4, "apr", "april", "abr", "abril");
  month(5, "may", "mai", "maio");
  month(6, "jun", "june", "junho");
  month(7, "jul", "july", "julho");
  month(8, "aug", "august", "ago", "agosto");
  month(9, "sep", "sept", "september", "set", "setembro");
  month(10, "oct", "october", "out", "outubro");
  month(11, "nov", "november", "novembro");
  month(12, "dec", "december", "dez", "dezembro");
  var ambiguousMonths = /* @__PURE__ */ new Set(["ago", "set", "out", "may", "mar"]);
  var keywords = {
    now: "now",
    agora: "now",
    today: "today",
    hoje: "today",
    tomorrow: "tomorrow",
    amanh\u00E3: "tomorrow",
    amanha: "tomorrow",
    yesterday: "yesterday",
    ontem: "yesterday",
    noon: "noon",
    "meio-dia": "noon",
    midnight: "midnight",
    "meia-noite": "midnight",
    next: "next",
    pr\u00F3ximo: "next",
    proximo: "next",
    pr\u00F3xima: "next",
    proxima: "next",
    last: "last",
    \u00FAltimo: "last",
    ultimo: "last",
    \u00FAltima: "last",
    ultima: "last",
    passado: "last",
    passada: "last",
    this: "this",
    este: "this",
    esta: "this",
    ago: "ago",
    atr\u00E1s: "ago",
    atras: "ago",
    in: "in",
    em: "in",
    daqui: "in",
    to: "in",
    as: "in",
    at: "at",
    \u00E0s: "at",
    and: "and",
    e: "and",
    a: "a",
    an: "a",
    one: "a",
    um: "a",
    uma: "a",
    x: "x"
  };
  var weekdays = {
    sunday: 0,
    sun: 0,
    domingo: 0,
    dom: 0,
    monday: 1,
    mon: 1,
    segunda: 1,
    "segunda-feira": 1,
    seg: 1,
    tuesday: 2,
    tue: 2,
    tues: 2,
    ter\u00E7a: 2,
    terca: 2,
    "ter\xE7a-feira": 2,
    "terca-feira": 2,
    ter: 2,
    wednesday: 3,
    wed: 3,
    quarta: 3,
    "quarta-feira": 3,
    qua: 3,
    thursday: 4,
    thu: 4,
    thurs: 4,
    quinta: 4,
    "quinta-feira": 4,
    qui: 4,
    friday: 5,
    fri: 5,
    sexta: 5,
    "sexta-feira": 5,
    sex: 5,
    saturday: 6,
    sat: 6,
    s\u00E1bado: 6,
    sabado: 6,
    sab: 6
  };
  var monthPattern = Object.keys(monthNames).sort((a, b) => b.length - a.length).join("|");
  function lex(code, format, vars = []) {
    let chars = [...code];
    let comment = findCommentStart(chars);
    let text = comment == -1 ? code : chars.slice(0, comment).join("");
    let tokens = [];
    let markup = [];
    let pos = 0;
    let colon = findDescriptionColon([...text]);
    if (colon != -1) {
      pos = [...text].slice(0, colon + 1).join("").length;
    }
    let eq = text.indexOf("=", pos);
    if (eq != -1) {
      let name = text.slice(pos, eq).trim();
      if (/^\p{L}[_ \p{L}\p{N}]*$/ui.test(name)) {
        let start = text.indexOf(name, pos);
        push({ kind: "variable", value: name, start, end: start + name.length }, "variable");
        push({ kind: "operator", value: "=", start: eq, end: eq + 1 }, "operator");
        pos = eq + 1;
      }
    }
    let knownVars = findVars(text, vars);
    let numberRe = buildNumberRegex(format);
    function push(token, tag) {
      tokens.push(token);
      if (tag) markup.push([token.start, token.end, tag]);
    }
    while (pos < text.length) {
      let rest = text.slice(pos);
      let m;
      if (/^\s/.test(rest)) {
        pos++;
        continue;
      }
      let varEnd = knownVars.get(pos);
      if (varEnd != void 0 && varEnd > pos) {
        push({ kind: "variable", value: text.slice(pos, varEnd), start: pos, end: varEnd }, "variable");
        pos = varEnd;
        continue;
      }
      if (m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?!\d)/.exec(rest)) {
        if (pushDate(+m[1], +m[2], +m[3], m[0])) continue;
      }
      if (m = /^(\d{1,2})([\/.\-])(\d{1,2})(?:\2(\d{4}|\d{2}))?(?![\d:])/.exec(rest)) {
        let sep = m[2];
        let hasYear = m[4] != void 0;
        if (sep == "/" || hasYear) {
          let a = +m[1], b = +m[3];
          let [dd, mm] = format.dateOrder == "mdy" ? [b, a] : [a, b];
          let year = hasYear ? expandYear(m[4]) : void 0;
          if (pushDate(year, mm, dd, m[0])) continue;
        }
      }
      if (m = new RegExp(`^(\\d{1,2})(?:st|nd|rd|th|\xBA|\xB0)?\\s+(?:of\\s+|de\\s+)?(${monthPattern})\\.?(?:\\s+(?:of\\s+|de\\s+)?(\\d{4}))?(?![\\p{L}\\d])`, "iu").exec(rest)) {
        let mon = monthNames[m[2].toLowerCase()];
        if (m[3] != void 0 || !ambiguousMonths.has(m[2].toLowerCase())) {
          if (pushDate(m[3] != void 0 ? +m[3] : void 0, mon, +m[1], m[0])) continue;
        }
      }
      if (m = new RegExp(`^(${monthPattern})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?(?![\\p{L}\\d:])`, "iu").exec(rest)) {
        let mon = monthNames[m[1].toLowerCase()];
        if (m[3] != void 0 || !ambiguousMonths.has(m[1].toLowerCase())) {
          if (pushDate(m[3] != void 0 ? +m[3] : void 0, mon, +m[2], m[0])) continue;
        }
      }
      if (m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*(am|pm|a\.m\.|p\.m\.))?(?![\d\p{L}])/iu.exec(rest)) {
        let seconds = clock(+m[1], +m[2], m[3] != void 0 ? +m[3] : 0, m[4]);
        if (seconds != void 0) {
          push({ kind: "time", value: m[0], start: pos, end: pos + m[0].length, seconds }, "date");
          pos += m[0].length;
          continue;
        }
      }
      if (m = /^(\d{1,2})h(\d{2})(?![\d\p{L}])/iu.exec(rest)) {
        let seconds = clock(+m[1], +m[2], 0);
        if (seconds != void 0) {
          push({ kind: "time", value: m[0], start: pos, end: pos + m[0].length, seconds }, "date");
          pos += m[0].length;
          continue;
        }
      }
      if (m = /^(\d{1,2})\s*(am|pm|a\.m\.|p\.m\.)(?![\p{L}])/iu.exec(rest)) {
        let seconds = clock(+m[1], 0, 0, m[2]);
        if (seconds != void 0) {
          push({ kind: "time", value: m[0], start: pos, end: pos + m[0].length, seconds }, "date");
          pos += m[0].length;
          continue;
        }
      }
      if (m = numberRe.exec(rest)) {
        let raw = m[0];
        push({ kind: "number", value: raw, start: pos, end: pos + raw.length, number: parseNumber(raw, format) }, "number");
        pos += raw.length;
        continue;
      }
      let ch = rest[0];
      if ("()".includes(ch)) {
        push({ kind: "bracket", value: ch, start: pos, end: pos + 1 }, "operator");
        pos++;
        continue;
      }
      if ("+-\u2212*\xD7/=".includes(ch)) {
        push({ kind: "operator", value: ch == "\u2212" ? "-" : ch == "\xD7" ? "*" : ch, start: pos, end: pos + 1 }, "operator");
        pos++;
        continue;
      }
      if (m = /^[\p{L}_][\p{L}\p{N}_]*(?:-[\p{L}]+)*\.?/u.exec(rest)) {
        let raw = m[0];
        let word2 = raw.replace(/\.$/, "");
        let lower = word2.toLowerCase();
        let end = pos + word2.length;
        if (isReferenceWord(lower)) {
          push({ kind: "reference", value: lower, start: pos, end }, "reference");
        } else if (lower == "x") {
          push({ kind: "operator", value: "*", start: pos, end }, "operator");
        } else {
          let tag;
          if (unitAliases[lower] != void 0) tag = "unit";
          else if (keywords[lower] != void 0 && !["at", "and", "a", "this"].includes(keywords[lower])) tag = "keyword";
          else if (weekdays[lower] != void 0) tag = "keyword";
          push({ kind: "word", value: lower, start: pos, end }, tag);
        }
        pos += raw.length;
        continue;
      }
      pos++;
    }
    tokens.push({ kind: "eof", value: "", start: text.length, end: text.length });
    return { tokens, markup };
    function pushDate(year, month2, day, raw) {
      let y = year ?? (/* @__PURE__ */ new Date()).getFullYear();
      if (!isValidDate(y, month2, day)) return false;
      push({ kind: "date", value: raw, start: pos, end: pos + raw.length, date: { year: y, month: month2, day } }, "date");
      pos += raw.length;
      return true;
    }
  }
  function expandYear(s) {
    if (s.length == 4) return +s;
    let n = +s;
    return n < 70 ? 2e3 + n : 1900 + n;
  }
  function clock(hours, minutes, seconds, meridiem) {
    if (meridiem) {
      let pm = meridiem.toLowerCase().startsWith("p");
      if (hours < 1 || hours > 12) return void 0;
      if (hours == 12) hours = 0;
      if (pm) hours += 12;
    }
    if (hours > 23 || minutes > 59 || seconds > 59) return void 0;
    return hours * 3600 + minutes * 60 + seconds;
  }
  function buildNumberRegex(format) {
    let t = escape(format.thousand);
    let d = escape(format.decimal);
    return new RegExp(`^(?:\\d{1,3}(?:${t}\\d{3})+|\\d+)(?:${d}\\d+|${t}\\d{1,2}(?!\\d))?(?![\\d])`);
  }
  function parseNumber(raw, format) {
    let dec = raw.lastIndexOf(format.decimal);
    if (dec == -1) {
      let alt = raw.lastIndexOf(format.thousand);
      if (alt != -1 && raw.length - alt - 1 <= 2) dec = alt;
    }
    let integer = (dec == -1 ? raw : raw.slice(0, dec)).replace(/\D/g, "");
    let fraction = dec == -1 ? "" : raw.slice(dec + 1);
    return parseFloat(fraction ? `${integer}.${fraction}` : integer);
  }
  function escape(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // datetime/engine.ts
  function evaluateDateLine(text, ctx) {
    let { tokens, markup } = lex(text, ctx.format, ctx.knownVars);
    let p = new Parser(tokens, ctx);
    let assignedVariable;
    if (p.is("variable") && p.peek().kind == "operator" && p.peek().value == "=") {
      assignedVariable = p.current.value.toLowerCase();
      p.next();
      p.next();
    }
    let result = p.parseLine();
    if (assignedVariable != void 0) {
      ctx.vars.set(assignedVariable, result);
    }
    return { result, markup, assignedVariable };
  }
  var Parser = class {
    constructor(tokens, ctx) {
      this.tokens = tokens;
      this.ctx = ctx;
      this.pos = 0;
    }
    get current() {
      return this.tokens[this.pos];
    }
    peek(offset = 1) {
      return this.tokens[Math.min(this.pos + offset, this.tokens.length - 1)];
    }
    next() {
      if (this.pos < this.tokens.length - 1) this.pos++;
    }
    eof() {
      return this.current.kind == "eof";
    }
    is(kind, ...values) {
      return this.current.kind == kind && (values.length == 0 || values.includes(this.current.value));
    }
    isKeyword(...names) {
      return this.current.kind == "word" && names.includes(keywords[this.current.value]);
    }
    isUnit() {
      return this.current.kind == "word" && unitOf(this.current.value) != void 0;
    }
    /** Skips words that carry no meaning (notes around the calculation). */
    skipNoise() {
      while (this.current.kind == "word" && this.isNoiseWord()) {
        this.next();
      }
    }
    isNoiseWord() {
      let w = this.current.value;
      if (unitOf(w) != void 0) return false;
      if (weekdays[w] != void 0) return false;
      let k = keywords[w];
      if (k == void 0) return true;
      return k == "at" || k == "and" || k == "this";
    }
    parseLine() {
      this.skipNoise();
      if (this.eof()) return new Nothing();
      let value = this.expression();
      return value;
    }
    expression() {
      let value = this.sum();
      this.skipNoise();
      if (this.isKeyword("in") && this.peekUnitAfterIn()) {
        this.next();
        let unit2 = unitOf(this.current.value);
        this.next();
        value = convert(value, unit2);
      }
      return value;
    }
    peekUnitAfterIn() {
      let t = this.peek();
      return t.kind == "word" && unitOf(t.value) != void 0;
    }
    sum() {
      let left = this.product();
      while (true) {
        this.skipNoise();
        if (this.is("operator", "+")) {
          this.next();
          left = add(left, this.product());
        } else if (this.is("operator", "-")) {
          this.next();
          left = subtract(left, this.product());
        } else {
          return left;
        }
      }
    }
    product() {
      let left = this.unary();
      while (true) {
        this.skipNoise();
        if (this.is("operator", "*")) {
          this.next();
          left = multiply(left, this.unary());
        } else if (this.is("operator", "/")) {
          this.next();
          left = divide(left, this.unary());
        } else {
          return left;
        }
      }
    }
    unary() {
      this.skipNoise();
      if (this.is("operator", "-")) {
        this.next();
        return negate(this.unary());
      }
      if (this.is("operator", "+")) {
        this.next();
        return this.unary();
      }
      return this.atom();
    }
    atom() {
      this.skipNoise();
      let t = this.current;
      if (this.eof()) {
        throw new Error("Expected a date, time, duration or number.");
      }
      if (t.kind == "bracket" && t.value == "(") {
        this.next();
        let value = this.expression();
        this.skipNoise();
        if (this.is("bracket", ")")) this.next();
        return this.withTrailingTime(value);
      }
      if (t.kind == "bracket") {
        this.next();
        return this.atom();
      }
      if (t.kind == "date") {
        this.next();
        let { year, month: month2, day } = t.date;
        return this.withTrailingTime(new DateValue(year, month2, day));
      }
      if (t.kind == "time") {
        this.next();
        return new TimeValue(t.seconds);
      }
      if (t.kind == "variable") {
        this.next();
        let value = this.ctx.vars.get(t.value.toLowerCase());
        if (value == void 0) throw new Error(`Variable "${t.value}" is not defined yet.`);
        return value;
      }
      if (t.kind == "reference") {
        this.next();
        return resolveReference(t.value, this.ctx.answers, this.ctx.line);
      }
      if (t.kind == "number" || this.isKeyword("a") && this.peekIsUnit()) {
        return this.durationOrNumber();
      }
      if (t.kind == "word") {
        return this.keyword();
      }
      if (t.kind == "operator" && t.value == "=") {
        this.next();
        return this.atom();
      }
      throw new Error(`Unexpected "${t.value}".`);
    }
    peekIsUnit() {
      let t = this.peek();
      return t.kind == "word" && unitOf(t.value) != void 0;
    }
    /** `3 days`, `1 hour 30 minutes`, `2 weeks ago`, or a plain number. */
    durationOrNumber() {
      let amount = this.amount();
      this.skipNoise();
      if (!this.isUnit()) {
        return new Numbr((0, import_big2.default)(amount));
      }
      let duration = Duration.of(amount, unitOf(this.current.value));
      this.next();
      while (true) {
        this.skipNoise();
        let isAmount = this.current.kind == "number" || this.isKeyword("a") && this.peekIsUnit();
        if (!isAmount) break;
        let next = this.peek();
        if (this.current.kind == "number" && !(next.kind == "word" && unitOf(next.value) != void 0)) break;
        let more = this.amount();
        this.skipNoise();
        duration = duration.add(Duration.of(more, unitOf(this.current.value)));
        this.next();
      }
      this.skipNoise();
      if (this.isKeyword("ago")) {
        this.next();
        return subtract(this.anchorFor(duration), duration);
      }
      return duration;
    }
    amount() {
      let t = this.current;
      this.next();
      if (t.kind == "number") return t.number;
      return 1;
    }
    /** `today` for whole-day durations, `now` otherwise. */
    anchorFor(duration) {
      return duration.isWholeDays ? this.today() : this.now();
    }
    today() {
      return DateValue.fromDate(this.ctx.now);
    }
    now() {
      return DateTimeValue.fromDate(this.ctx.now);
    }
    keyword() {
      let t = this.current;
      let k = keywords[t.value];
      if (weekdays[t.value] != void 0) {
        this.next();
        return this.withTrailingTime(this.weekday(weekdays[t.value], 0));
      }
      switch (k) {
        case "today":
          this.next();
          return this.withTrailingTime(this.today());
        case "now":
          this.next();
          return this.now();
        case "tomorrow":
          this.next();
          return this.withTrailingTime(this.today().addDays(1));
        case "yesterday":
          this.next();
          return this.withTrailingTime(this.today().addDays(-1));
        case "noon":
          this.next();
          return new TimeValue(12 * SECONDS_PER_HOUR);
        case "midnight":
          this.next();
          return new TimeValue(0);
        case "next":
        case "last": {
          this.next();
          this.skipNoise();
          let direction = k == "next" ? 1 : -1;
          let w = this.current.value;
          if (weekdays[w] != void 0) {
            this.next();
            return this.withTrailingTime(this.weekday(weekdays[w], direction));
          }
          let unit2 = unitOf(w);
          if (unit2 != void 0) {
            this.next();
            return this.withTrailingTime(add(this.today(), Duration.of(direction, unit2)));
          }
          throw new Error(`Expected a weekday or unit after "${t.value}".`);
        }
        case "in": {
          this.next();
          let value = this.durationOrNumber();
          if (value instanceof Duration) {
            return add(this.anchorFor(value), value);
          }
          return value;
        }
      }
      this.next();
      return this.atom();
    }
    /** Nearest weekday: direction 0 = today or later, 1 = strictly after today, -1 = strictly before. */
    weekday(target, direction) {
      let today = this.today();
      let delta = (target - today.weekday + 7) % 7;
      if (direction == 1 && delta == 0) delta = 7;
      if (direction == -1) delta = delta == 0 ? -7 : delta - 7;
      return today.addDays(delta);
    }
    /** `20/10/1988 10:00`, `tomorrow at 9am`: a date followed by a time becomes a datetime. */
    withTrailingTime(value) {
      this.skipNoise();
      if (value instanceof DateValue && this.current.kind == "time") {
        let seconds = this.current.seconds;
        this.next();
        return value.withTime(seconds);
      }
      if (value instanceof DateValue && this.isKeyword("noon", "midnight")) {
        let seconds = keywords[this.current.value] == "noon" ? 12 * SECONDS_PER_HOUR : 0;
        this.next();
        return value.withTime(seconds);
      }
      return value;
    }
  };
  function describe(v) {
    let kind = v.kind;
    switch (kind) {
      case "date":
        return "a date";
      case "time":
        return "a time";
      case "datetime":
        return "a date and time";
      case "duration":
        return "a duration";
      case "numbr":
        return "a number";
    }
    return "a value";
  }
  function toNumber(v) {
    return v instanceof Numbr ? +v.value : void 0;
  }
  function addDurationToDate(date, d) {
    let shifted = date.addMonths(d.months);
    if (d.seconds % SECONDS_PER_DAY == 0) {
      return shifted.addDays(d.seconds / SECONDS_PER_DAY);
    }
    return shifted.withTime(0).addSeconds(d.seconds);
  }
  function addDurationToDateTime(dt, d) {
    return dt.addMonths(d.months).addSeconds(d.seconds);
  }
  function addDurationToTime(t, d) {
    if (d.months != 0) throw new Error("Cannot add months or years to a time of day.");
    return TimeValue.normalized(t.seconds + t.dayOffset * SECONDS_PER_DAY + d.seconds);
  }
  function add(a, b) {
    if (a instanceof Nothing) return b;
    if (b instanceof Nothing) return a;
    if (a instanceof Duration && b instanceof Duration) return a.add(b);
    if (a instanceof DateValue && b instanceof Duration) return addDurationToDate(a, b);
    if (a instanceof Duration && b instanceof DateValue) return addDurationToDate(b, a);
    if (a instanceof DateTimeValue && b instanceof Duration) return addDurationToDateTime(a, b);
    if (a instanceof Duration && b instanceof DateTimeValue) return addDurationToDateTime(b, a);
    if (a instanceof TimeValue && b instanceof Duration) return addDurationToTime(a, b);
    if (a instanceof Duration && b instanceof TimeValue) return addDurationToTime(b, a);
    if (a instanceof TimeValue && b instanceof TimeValue) return addDurationToTime(a, new Duration(0, b.seconds));
    if (a instanceof DateValue && b instanceof TimeValue) return a.withTime(0).addSeconds(b.seconds);
    if (a instanceof TimeValue && b instanceof DateValue) return b.withTime(0).addSeconds(a.seconds);
    if (a instanceof DateTimeValue && b instanceof TimeValue) return a.addSeconds(b.seconds);
    if (a instanceof TimeValue && b instanceof DateTimeValue) return b.addSeconds(a.seconds);
    if (a instanceof Numbr && b instanceof Numbr) return new Numbr(a.value.add(b.value));
    if (a instanceof Numbr && !(b instanceof Numbr)) return add(Duration.of(+a.value, "day"), b);
    if (b instanceof Numbr && !(a instanceof Numbr)) return add(a, Duration.of(+b.value, "day"));
    throw new Error(`Cannot add ${describe(a)} and ${describe(b)}.`);
  }
  function subtract(a, b) {
    if (a instanceof Nothing) return negate(b);
    if (b instanceof Nothing) return a;
    if (a instanceof Duration && b instanceof Duration) return a.add(b.negate());
    if (b instanceof Duration) return add(a, b.negate());
    if (a instanceof DateValue && b instanceof DateValue) {
      return new Duration(0, (a.epochDays - b.epochDays) * SECONDS_PER_DAY);
    }
    if ((a instanceof DateValue || a instanceof DateTimeValue) && (b instanceof DateValue || b instanceof DateTimeValue)) {
      let as = a instanceof DateValue ? a.withTime(0).epochSeconds : a.epochSeconds;
      let bs = b instanceof DateValue ? b.withTime(0).epochSeconds : b.epochSeconds;
      return new Duration(0, as - bs);
    }
    if (a instanceof TimeValue && b instanceof TimeValue) {
      return new Duration(0, a.seconds + a.dayOffset * SECONDS_PER_DAY - (b.seconds + b.dayOffset * SECONDS_PER_DAY));
    }
    if (a instanceof DateTimeValue && b instanceof TimeValue) return a.addSeconds(-b.seconds);
    if (a instanceof Numbr && b instanceof Numbr) return new Numbr(a.value.minus(b.value));
    if (b instanceof Numbr && !(a instanceof Numbr)) return subtract(a, Duration.of(+b.value, "day"));
    throw new Error(`Cannot subtract ${describe(b)} from ${describe(a)}.`);
  }
  function multiply(a, b) {
    let na = toNumber(a), nb = toNumber(b);
    if (a instanceof Duration && nb != void 0) return a.scale(nb);
    if (b instanceof Duration && na != void 0) return b.scale(na);
    if (na != void 0 && nb != void 0) return new Numbr(a.value.mul(b.value));
    throw new Error(`Cannot multiply ${describe(a)} by ${describe(b)}.`);
  }
  function divide(a, b) {
    let na = toNumber(a), nb = toNumber(b);
    if (nb === 0) throw new Error("Division by zero.");
    if (a instanceof Duration && nb != void 0) return a.scale(1 / nb);
    if (a instanceof Duration && b instanceof Duration) {
      if (b.approximateSeconds == 0) throw new Error("Division by zero.");
      return new Numbr((0, import_big2.default)(a.approximateSeconds / b.approximateSeconds));
    }
    if (na != void 0 && nb != void 0) return new Numbr(a.value.div(b.value));
    throw new Error(`Cannot divide ${describe(a)} by ${describe(b)}.`);
  }
  function negate(a) {
    if (a instanceof Duration) return a.negate();
    if (a instanceof Numbr) return new Numbr(a.value.mul(-1));
    if (a instanceof Nothing) return a;
    throw new Error(`Cannot negate ${describe(a)}.`);
  }
  function convert(a, unit2) {
    if (a instanceof Duration) return a.withUnit(unit2);
    if (a instanceof TimeValue) return new Duration(0, a.seconds + a.dayOffset * SECONDS_PER_DAY).withUnit(unit2);
    if (a instanceof Numbr) return Duration.of(+a.value, unit2);
    throw new Error(`Cannot convert ${describe(a)} to ${unit2}s.`);
  }

  // format.ts
  var import_big3 = __toESM(require_big());
  var formatPresets = {
    "dot-thousand": { decimal: ".", thousand: ",", dateOrder: "mdy" },
    "comma-decimal": { decimal: ",", thousand: ".", dateOrder: "dmy" }
  };
  var defaultFormatKey = "dot-thousand";
  function formatNumber(value, format, options = {}) {
    const minDecimals = options.minDecimals ?? 0;
    const maxDecimals = Math.max(minDecimals, options.maxDecimals ?? 6);
    const big = value instanceof import_big3.default ? value : (0, import_big3.default)(value);
    const fixed = big.round(maxDecimals, import_big3.default.roundHalfUp).toFixed(maxDecimals);
    const negative = fixed.startsWith("-") && !/^-0\.?0*$/.test(fixed);
    const unsigned = fixed.replace(/^-/, "");
    let [integer, fraction = ""] = unsigned.split(".");
    fraction = fraction.replace(/0+$/, "");
    while (fraction.length < minDecimals) fraction += "0";
    const groupedInteger = addThousands(integer, format.thousand);
    const text = fraction.length > 0 ? `${groupedInteger}${format.decimal}${fraction}` : groupedInteger;
    return negative ? `-${text}` : text;
  }
  function addThousands(integer, separator) {
    if (!separator || integer.length <= 3) return integer;
    return integer.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  }
  function pad2(n) {
    return n < 10 ? `0${n}` : `${n}`;
  }

  // datetime/format.ts
  var weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function formatDate(d, format, withWeekday = true) {
    let parts = format.dateOrder == "mdy" ? [pad2(d.month), pad2(d.day), d.year] : [pad2(d.day), pad2(d.month), d.year];
    let text = parts.join("/");
    return withWeekday ? `${text} (${weekdayNames[d.weekday].slice(0, 3)})` : text;
  }
  function formatTime(t) {
    let h = Math.floor(t.seconds / SECONDS_PER_HOUR);
    let m = Math.floor(t.seconds % SECONDS_PER_HOUR / SECONDS_PER_MINUTE);
    let s = Math.round(t.seconds % SECONDS_PER_MINUTE);
    let text = `${pad2(h)}:${pad2(m)}` + (s != 0 ? `:${pad2(s)}` : "");
    if (t.dayOffset != 0) {
      let n = Math.abs(t.dayOffset);
      text += ` (${t.dayOffset > 0 ? "+" : "-"}${n} day${n == 1 ? "" : "s"})`;
    }
    return text;
  }
  function formatDateTime(dt, format) {
    return `${formatDate(dt.date, format, false)} ${formatTime(dt.time)} (${weekdayNames[dt.date.weekday].slice(0, 3)})`;
  }
  function plural(n, unit2) {
    return Math.abs(n) == 1 ? unit2 : `${unit2}s`;
  }
  function formatDuration(d, format) {
    if (d.unit != void 0) {
      let amount = d.amountIn(d.unit);
      return `${formatNumber(amount, format, { maxDecimals: 2 })} ${plural(amount, d.unit)}`;
    }
    if (d.isZero) return "0 seconds";
    let negative = d.months < 0 || d.months == 0 && d.seconds < 0;
    let months = Math.abs(d.months);
    let seconds = Math.abs(d.seconds);
    let mixed = d.months > 0 && d.seconds < 0 || d.months < 0 && d.seconds > 0;
    let parts = [];
    let push = (n, unit2) => {
      if (n != 0) parts.push(`${formatNumber(n, format, { maxDecimals: 2 })} ${plural(n, unit2)}`);
    };
    let years = Math.trunc(months / 12);
    push(years, "year");
    push(months - years * 12, "month");
    if (mixed) {
      seconds = d.seconds;
    }
    let sign = mixed && seconds < 0 ? -1 : 1;
    seconds = Math.abs(seconds);
    let days = Math.floor(seconds / SECONDS_PER_DAY);
    seconds -= days * SECONDS_PER_DAY;
    let hours = Math.floor(seconds / SECONDS_PER_HOUR);
    seconds -= hours * SECONDS_PER_HOUR;
    let minutes = Math.floor(seconds / SECONDS_PER_MINUTE);
    seconds -= minutes * SECONDS_PER_MINUTE;
    push(days * sign, "day");
    push(hours * sign, "hour");
    push(minutes * sign, "minute");
    push(Math.round(seconds * 1e3) / 1e3 * sign, "second");
    let text = parts.join(" ");
    return negative && !mixed ? `-${text}` : text;
  }

  // parser/lex.ts
  var EOF = "";
  function lex2(code, vars = []) {
    let chars = [...code];
    let comment = findCommentStart(chars);
    if (comment != -1) {
      chars = chars.slice(0, comment);
    }
    let l = new Lexer(chars, findVars(chars.join(""), vars));
    let colon = findDescriptionColon(l.code);
    if (colon != -1) {
      l.start = l.end = colon + 1;
    }
    let e = l.code.indexOf("=", l.end);
    if (e != -1) {
      let s = l.end;
      while (l.code[s] == " ") {
        s++;
      }
      while (l.code[e - 1] == " ") {
        e--;
      }
      let value = l.code.slice(s, e).join("");
      if (/^\p{L}[_ \p{L}\p{N}]*$/ui.test(value)) {
        l.tokens.push({ kind: "variable", value, start: s, end: e });
        l.start = l.end = e;
      }
    }
    let state = root;
    while (state) {
      state = state(l);
    }
    l.tokens.push({ kind: "eof", value: "", start: l.start, end: l.end });
    return l.tokens;
  }
  var Lexer = class {
    constructor(code, vars) {
      this.code = code;
      this.vars = vars;
      this.start = 0;
      this.end = 0;
      this.tokens = [];
    }
    next() {
      let ch = this.end < this.code.length ? this.code[this.end] : EOF;
      this.end++;
      return ch;
    }
    backup() {
      this.end--;
    }
    peek() {
      let ch = this.next();
      this.backup();
      return ch;
    }
    word() {
      return this.code.slice(this.start, this.end).join("");
    }
    emit(tag) {
      let word2 = this.word();
      let lower = word2.toLowerCase();
      if (tag == "word") {
        if (operators.aggregate.has(lower)) {
          if (this.onlyWordsSoFar()) {
            tag = "operator";
            word2 = lower;
          }
        } else if (allOperators.has(lower)) {
          tag = "operator";
          word2 = lower;
        } else if (isReferenceWord(lower)) {
          tag = "reference";
          word2 = lower;
        } else if (constants[lower] != void 0) {
          tag = "number";
          word2 = lower;
        } else if (functions.has(lower) && this.peekNonSpace() == "(") {
          tag = "function";
          word2 = lower;
        }
      }
      this.tokens.push({ kind: tag, value: word2, start: this.start, end: this.end });
      this.start = this.end;
    }
    onlyWordsSoFar() {
      let t = this.tokens;
      if (t.length >= 2 && t[0].kind == "variable" && t[1].kind == "operator" && t[1].value == "=") {
        t = t.slice(2);
      }
      return t.every((token) => token.kind == "word");
    }
    peekNonSpace() {
      let i = this.end;
      while (i < this.code.length && this.code[i] == " ") i++;
      return i < this.code.length ? this.code[i] : EOF;
    }
    drop() {
      this.start = this.end;
    }
    accept(valid) {
      if (valid.test(this.next())) {
        return true;
      }
      this.backup();
      return false;
    }
    acceptRun(valid) {
      while (valid.test(this.next())) {
      }
      this.backup();
    }
  };
  function root(l) {
    let ch = l.next();
    if (ch == EOF) {
      return null;
    }
    let varEnd = l.vars.get(l.start);
    if (varEnd != void 0) {
      l.end = varEnd;
      l.emit("variable");
      return root;
    }
    if ("0" <= ch && ch <= "9") {
      l.backup();
      return number;
    }
    if (ch == "\u{1F4AF}") {
      l.emit("number");
      return root;
    }
    if (ch == ".") {
      if (/[0-9]/.test(l.peek())) {
        l.backup();
        return number;
      }
      l.emit("word");
      return root;
    }
    if ("()".includes(ch)) {
      l.emit("bracket");
      return root;
    }
    if ("+-\u2212*/%^=".includes(ch)) {
      l.emit("operator");
      return root;
    }
    if ("\xD7".includes(ch)) {
      l.emit("operator");
      return root;
    }
    if (ch == "\u0192") {
      if (l.accept(/ы/)) {
        scanNumber(l);
        l.emit("variable");
        return root;
      }
      l.emit("word");
      return root;
    }
    if (ch == "\u27E6") {
      let ch2;
      while ((ch2 = l.next()) != EOF) {
        if (ch2 == "\u27E7") {
          l.emit("reference");
          return root;
        }
      }
      l.emit("word");
      return root;
    }
    if (currencySigns.has(ch)) {
      l.emit("word");
      return root;
    }
    if (isAlphabetic(ch)) {
      l.backup();
      return word;
    }
    l.drop();
    return root;
  }
  function number(l) {
    scanNumber(l);
    if (l.accept(/%/)) {
      l.emit("percentage");
    } else {
      l.emit("number");
    }
    return root;
  }
  function word(l) {
    while (isAlphabetic(l.next())) {
    }
    l.backup();
    if (/^(prev|previous|line)$/i.test(l.word()) && /[0-9]/.test(l.peek())) {
      l.acceptRun(/[0-9]/);
    }
    l.emit("word");
    return root;
  }
  function scanNumber(l) {
    let digits = /[0-9]/;
    l.acceptRun(digits);
    while (l.accept(/[\s,'_]/)) {
      if (l.accept(digits)) {
        l.acceptRun(digits);
      } else {
        l.backup();
        break;
      }
    }
    if (l.accept(/\./)) {
      l.acceptRun(digits);
    }
    l.accept(/[kM]/);
  }
  function isAlphabetic(r) {
    return r === "_" || /\p{Alphabetic}/u.test(r);
  }

  // parser/parser.ts
  var Parser2 = class {
    constructor(stream) {
      this.stream = stream;
      this.pos = 0;
      this.words = [];
      this.warnings = [];
      this.current = stream[0];
    }
    next() {
      if (this.pos < this.stream.length - 1) {
        this.pos++;
      } else {
        return;
      }
      this.previous = this.current;
      this.current = this.stream[this.pos];
      if (this.previous.kind == "word") {
        this.words.push(this.previous);
      } else {
        this.words = [];
      }
    }
    skip() {
      while (this.stream[this.pos].kind == "word") {
        this.words.push(this.stream[this.pos]);
        this.pos++;
      }
      this.current = this.stream[this.pos];
    }
    eof() {
      return this.current.kind == "eof";
    }
    is(kind, ...values) {
      return this.current.kind == kind && (values.includes(this.current.value) || values.length == 0);
    }
    isNext(kind, ...values) {
      let token = this.stream[this.pos + 1];
      return token.kind == kind && (values.includes(token.value) || values.length == 0);
    }
  };
  function parse(tokens) {
    let p = new Parser2(tokens);
    return [assignment(p), p.warnings];
  }
  function assignment(p) {
    if (p.is("variable") && p.isNext("operator", "=")) {
      let variable = p.current;
      p.next();
      let op = p.current;
      p.next();
      let rhs = expression(p);
      return new Assignment(op, variable, rhs);
    }
    return expression(p);
  }
  function expression(p) {
    p.skip();
    let node = multiplication(p);
    while (p.is("operator")) {
      let op = p.current;
      let wordsBeforeOp = p.words.length;
      p.next();
      if (p.eof()) return node;
      if (operators.into.has(op.value)) {
        if (p.is("word")) {
          let currency = toCurrency(p.current);
          p.next();
          if (currency != void 0) {
            node = new Conversion(op, node, currency);
          }
          p.skip();
        }
      } else if (operators.of.has(op.value)) {
        if (wordsBeforeOp > 0) {
          p.skip();
          continue;
        }
        let rhs = multiplication(p);
        node = new Fraction(op, node, rhs);
      } else if (operators.addition.has(op.value)) {
        p.skip();
        let rhs = multiplication(p);
        node = new Binary(op, node, rhs);
      } else if (operators.multiplication.has(op.value)) {
        p.skip();
        let rhs = power(p);
        node = new Binary(op, node, rhs);
      }
    }
    return node;
  }
  function multiplication(p) {
    let node = power(p);
    while (p.is("operator", ...operators.multiplication)) {
      let op = p.current;
      p.next();
      p.skip();
      if (p.eof()) return node;
      let rhs = power(p);
      node = new Binary(op, node, rhs);
    }
    return node;
  }
  function power(p) {
    let node = unary(p);
    if (p.is("operator", "^")) {
      let op = p.current;
      p.next();
      p.skip();
      let rhs = power(p);
      node = new Binary(op, node, rhs);
    }
    return node;
  }
  function unary(p) {
    if (p.is("operator", "-", "\u2212", "+")) {
      let token = p.current;
      p.next();
      p.skip();
      return new Unary(token, unary(p));
    }
    return primary(p);
  }
  function primary(p) {
    if (p.is("bracket", "(")) {
      p.next();
      p.skip();
      let node = expression(p);
      if (p.is("bracket", ")")) {
        p.next();
        p.skip();
        if (p.eof()) return node;
      }
      return node;
    }
    return number2(p);
  }
  function toCurrency(token) {
    if (token == void 0) {
      return void 0;
    }
    let code = findCurrencyCode(token.value);
    if (code) {
      return new Currency(token);
    }
    return void 0;
  }
  function number2(p) {
    if (p.current.kind == "number") {
      let currency = toCurrency(p.words.length > 0 ? p.words[p.words.length - 1] : void 0);
      let node = new Value(p.current, currency);
      p.next();
      currency = toCurrency(p.current);
      if (currency) node.currency = currency;
      p.skip();
      return node;
    }
    if (p.is("variable")) {
      let currency = toCurrency(p.words.length > 0 ? p.words[p.words.length - 1] : void 0);
      let node = new Variable(p.current);
      p.next();
      currency = toCurrency(p.current) || currency;
      if (currency) node = new Conversion(void 0, node, currency);
      p.skip();
      return node;
    }
    if (p.is("percentage")) {
      let node = new Percentage(p.current);
      p.next();
      p.skip();
      return node;
    }
    if (p.is("reference")) {
      let currency = toCurrency(p.words.length > 0 ? p.words[p.words.length - 1] : void 0);
      let node = new Reference(p.current);
      p.next();
      currency = toCurrency(p.current) || currency;
      if (currency) node = new Conversion(void 0, node, currency);
      p.skip();
      return node;
    }
    if (p.is("operator", ...operators.aggregate)) {
      let node = new Aggregate(p.current);
      p.next();
      p.skip();
      return node;
    }
    if (p.is("function")) {
      let name = p.current;
      p.next();
      if (p.is("bracket", "(")) {
        p.next();
        p.skip();
        let arg = expression(p);
        if (p.is("bracket", ")")) {
          p.next();
        }
        p.skip();
        return new FunctionCall(name, arg);
      }
      p.skip();
      return new Nil();
    }
    p.next();
    if (p.eof()) return new Nil();
    return expression(p);
  }

  // runtime.ts
  var defaultMode = "numbers";
  var defaultRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 1.23,
    RUB: 0.013,
    THB: 0.027,
    BTC: 6e4,
    ETH: 3e3
  };
  function evaluateText(text, options = {}) {
    const mode = options.mode || defaultMode;
    const format = options.format || formatPresets[options.formatKey || defaultFormatKey];
    const rates = options.rates || defaultRates;
    const now = options.now || /* @__PURE__ */ new Date();
    const answers = [];
    const lines = text.split(/\r?\n/);
    const knownVars = [];
    const vars = /* @__PURE__ */ new Map();
    const aggregateLines = /* @__PURE__ */ new Set();
    return lines.map((expression2, lineIndex) => {
      const trimmed = expression2.trim();
      if (trimmed.startsWith("#")) {
        const title = trimmed.replace(/^#+\s*/, "");
        answers.push(new Header(title));
        return line(expression2, title, "", "header", [], wholeLine(expression2, "header"));
      }
      if (trimmed.startsWith(":")) {
        const desc = trimmed.replace(/^:\s*/, "");
        answers.push(new Nothing());
        return line(expression2, desc, "", "description", [], wholeLine(expression2, "description"));
      }
      if (trimmed.length === 0 || trimmed.startsWith("//")) {
        answers.push(new Nothing());
        const kind = trimmed.length === 0 ? "nothing" : "comment";
        return line(expression2, "", "", kind, [], wholeLine(expression2, "comment"));
      }
      try {
        let outcome;
        let highlight;
        let warnings;
        if (mode === "datetime") {
          const { result, markup, assignedVariable } = evaluateDateLine(expression2, {
            now,
            format,
            answers,
            line: lineIndex,
            vars,
            knownVars
          });
          if (assignedVariable != void 0) knownVars.push(assignedVariable);
          outcome = { result, markup, warnings: [], isAggregate: false };
          highlight = buildHighlightSegments(expression2, markup);
          warnings = [];
          addHints(highlight, expression2, vars, answers, lineIndex, format, assignedVariable);
        } else {
          const { normalized, map } = normalizeLine(expression2, format);
          const [node, parseWarnings] = parse(lex2(normalized, knownVars));
          const result = node.evaluate(createContext({ rates, answers, line: lineIndex, vars, aggregateLines }));
          if (node instanceof Assignment) {
            knownVars.push(tokenToVariableName(node.variable));
          }
          outcome = { result, markup: node.highlight(), warnings: parseWarnings, isAggregate: node instanceof Aggregate };
          highlight = mapSegmentsToOriginal(buildHighlightSegments(normalized, outcome.markup), map, expression2.length);
          warnings = mapWarningsToOriginal(parseWarnings, map, expression2.length);
          const assigned = node instanceof Assignment ? tokenToVariableName(node.variable) : void 0;
          addHints(highlight, expression2, vars, answers, lineIndex, format, assigned);
        }
        answers.push(outcome.result);
        if (outcome.isAggregate) aggregateLines.add(lineIndex);
        const formatted = formatResult(outcome.result, format);
        const kind = outcome.isAggregate ? "total" : formatted.kind;
        const comment = commentSegment(expression2);
        if (comment) highlight.push(comment);
        return line(expression2, formatted.text, formatted.raw, kind, warnings, highlight);
      } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        answers.push(new Nothing());
        return line(expression2, message, "", "error", [], []);
      }
    });
  }
  function line(expression2, result, raw, kind, warnings, highlight) {
    return { expression: expression2, result, raw, kind, warnings, highlight };
  }
  function addHints(segments, expression2, vars, answers, line2, format, assigned) {
    let skippedAssignment = false;
    for (const segment of segments) {
      const word2 = expression2.slice(segment.start, segment.end).toLowerCase();
      let value;
      if (segment.tag === "variable") {
        if (assigned != void 0 && !skippedAssignment && word2 === assigned) {
          skippedAssignment = true;
          continue;
        }
        value = vars.get(word2);
      } else if (segment.tag === "reference") {
        try {
          value = resolveReference(word2, answers, line2);
        } catch {
          value = void 0;
        }
      }
      if (value == void 0) continue;
      const text = formatResult(value, format).text;
      if (text) segment.hint = text;
    }
  }
  function wholeLine(expression2, tag) {
    return expression2.length > 0 ? [{ start: 0, end: expression2.length, tag }] : [];
  }
  function commentSegment(expression2) {
    const index = expression2.indexOf("//");
    if (index === -1) return void 0;
    return { start: index, end: expression2.length, tag: "comment" };
  }
  function formatResult(result, format) {
    if (result instanceof Numbr) {
      const info = result.currency ? findCurrencyInfo(result.currency) : void 0;
      const decimals = info?.dp ?? 2;
      const formatted = result.currency ? formatNumber(result.value, format, { minDecimals: Math.min(decimals, 2), maxDecimals: decimals }) : formatNumber(result.value, format, { maxDecimals: 6 });
      return {
        text: result.currency ? `${formatted} ${result.currency}` : formatted,
        raw: result.value.toString(),
        kind: "numbr"
      };
    }
    if (result instanceof Percent) {
      return {
        text: `${formatNumber(result.value, format, { maxDecimals: 6 })}%`,
        raw: `${result.value.toString()}%`,
        kind: "percent"
      };
    }
    if (result instanceof DateValue) {
      const text = formatDate(result, format);
      return { text, raw: formatDate(result, format, false), kind: "date" };
    }
    if (result instanceof TimeValue) {
      const text = formatTime(result);
      return { text, raw: text, kind: "time" };
    }
    if (result instanceof DateTimeValue) {
      const text = formatDateTime(result, format);
      return { text, raw: text, kind: "datetime" };
    }
    if (result instanceof Duration) {
      const text = formatDuration(result, format);
      return { text, raw: text, kind: "duration" };
    }
    if (result instanceof Header) {
      return { text: result.title, raw: "", kind: "header" };
    }
    return { text: "", raw: "", kind: "nothing" };
  }
  function buildHighlightSegments(text, markup) {
    if (!markup || markup.length === 0 || text.length === 0) {
      return [];
    }
    const mask = new Array(text.length);
    for (const [start, end, tag] of markup) {
      if (start >= end) continue;
      const boundedStart = Math.max(0, Math.min(text.length, start));
      const boundedEnd = Math.max(boundedStart, Math.min(text.length, end));
      for (let i = boundedStart; i < boundedEnd; i++) {
        if (!mask[i]) mask[i] = tag;
      }
    }
    const segments = [];
    let index = 0;
    while (index < text.length) {
      const tag = mask[index];
      if (!tag) {
        index++;
        continue;
      }
      let end = index + 1;
      while (end < text.length && mask[end] === tag) {
        end++;
      }
      segments.push({ start: index, end, tag });
      index = end;
    }
    return segments;
  }
  function normalizeLine(line2, format) {
    const map = [];
    if (format.decimal === "." && format.thousand === ",") {
      for (let i = 0; i < line2.length; i++) {
        map.push(i);
      }
      return { normalized: line2, map };
    }
    let normalized = "";
    for (let i = 0; i < line2.length; i++) {
      const ch = line2[i];
      if (ch === format.decimal) {
        normalized += ".";
        map.push(i);
        continue;
      }
      if (ch === format.thousand) {
        const prev = line2[i - 1];
        const next = line2[i + 1];
        if (isDigit2(prev) && isDigit2(next)) {
          continue;
        }
      }
      normalized += ch;
      map.push(i);
    }
    return { normalized, map };
  }
  function isDigit2(ch) {
    return ch !== void 0 && ch >= "0" && ch <= "9";
  }
  function mapIndexStart(index, map, originalLength) {
    if (index <= 0) return 0;
    if (index >= map.length) return originalLength;
    return map[index];
  }
  function mapIndexEnd(index, map, originalLength) {
    if (index <= 0) return 0;
    if (index > map.length) return originalLength;
    return map[index - 1] + 1;
  }
  function mapSegmentsToOriginal(segments, map, originalLength) {
    if (map.length === 0) return segments;
    return segments.map((segment) => ({
      start: mapIndexStart(segment.start, map, originalLength),
      end: mapIndexEnd(segment.end, map, originalLength),
      tag: segment.tag
    }));
  }
  function mapWarningsToOriginal(warnings, map, originalLength) {
    if (map.length === 0) return warnings;
    return warnings.map((w) => ({
      start: mapIndexStart(w.start, map, originalLength),
      end: mapIndexEnd(w.end, map, originalLength),
      message: w.message
    }));
  }

  // web/runtime-client.ts
  var api = {
    evaluate(text, options = {}) {
      return evaluateText(text, {
        formatKey: options.formatKey,
        mode: options.mode,
        now: options.now,
        rates: defaultRates
      });
    },
    formatPresets,
    defaultFormatKey,
    defaultMode
  };
  globalThis.NumbrRuntime = api;
})();
//# sourceMappingURL=numbr.js.map
