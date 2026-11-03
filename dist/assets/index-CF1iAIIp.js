(function () {
  const E = document.createElement("link").relList;
  if (E && E.supports && E.supports("modulepreload")) return;
  for (const _ of document.querySelectorAll('link[rel="modulepreload"]')) s(_);
  new MutationObserver((_) => {
    for (const j of _)
      if (j.type === "childList")
        for (const W of j.addedNodes)
          W.tagName === "LINK" && W.rel === "modulepreload" && s(W);
  }).observe(document, { childList: !0, subtree: !0 });
  function N(_) {
    const j = {};
    return (
      _.integrity && (j.integrity = _.integrity),
      _.referrerPolicy && (j.referrerPolicy = _.referrerPolicy),
      _.crossOrigin === "use-credentials"
        ? (j.credentials = "include")
        : _.crossOrigin === "anonymous"
          ? (j.credentials = "omit")
          : (j.credentials = "same-origin"),
      j
    );
  }
  function s(_) {
    if (_.ep) return;
    _.ep = !0;
    const j = N(_);
    fetch(_.href, j);
  }
})();
var Es = { exports: {} },
  un = {};
var em;
function gy() {
  if (em) return un;
  em = 1;
  var d = Symbol.for("react.transitional.element"),
    E = Symbol.for("react.fragment");
  function N(s, _, j) {
    var W = null;
    if (
      (j !== void 0 && (W = "" + j),
      _.key !== void 0 && (W = "" + _.key),
      "key" in _)
    ) {
      j = {};
      for (var nt in _) nt !== "key" && (j[nt] = _[nt]);
    } else j = _;
    return (
      (_ = j.ref),
      { $$typeof: d, type: s, key: W, ref: _ !== void 0 ? _ : null, props: j }
    );
  }
  return ((un.Fragment = E), (un.jsx = N), (un.jsxs = N), un);
}
var um;
function Sy() {
  return (um || ((um = 1), (Es.exports = gy())), Es.exports);
}
var g = Sy(),
  bs = { exports: {} },
  K = {};
var nm;
function Ty() {
  if (nm) return K;
  nm = 1;
  var d = Symbol.for("react.transitional.element"),
    E = Symbol.for("react.portal"),
    N = Symbol.for("react.fragment"),
    s = Symbol.for("react.strict_mode"),
    _ = Symbol.for("react.profiler"),
    j = Symbol.for("react.consumer"),
    W = Symbol.for("react.context"),
    nt = Symbol.for("react.forward_ref"),
    V = Symbol.for("react.suspense"),
    Q = Symbol.for("react.memo"),
    A = Symbol.for("react.lazy"),
    y = Symbol.for("react.activity"),
    M = Symbol.for("react.view_transition"),
    q = Symbol.iterator;
  function yt(r) {
    return r === null || typeof r != "object"
      ? null
      : ((r = (q && r[q]) || r["@@iterator"]),
        typeof r == "function" ? r : null);
  }
  var zt = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    rt = Object.assign,
    Sl = {};
  function ul(r, p, B) {
    ((this.props = r),
      (this.context = p),
      (this.refs = Sl),
      (this.updater = B || zt));
  }
  ((ul.prototype.isReactComponent = {}),
    (ul.prototype.setState = function (r, p) {
      if (typeof r != "object" && typeof r != "function" && r != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, r, p, "setState");
    }),
    (ul.prototype.forceUpdate = function (r) {
      this.updater.enqueueForceUpdate(this, r, "forceUpdate");
    }));
  function Ja() {}
  Ja.prototype = ul.prototype;
  function Yl(r, p, B) {
    ((this.props = r),
      (this.context = p),
      (this.refs = Sl),
      (this.updater = B || zt));
  }
  var Gl = (Yl.prototype = new Ja());
  ((Gl.constructor = Yl), rt(Gl, ul.prototype), (Gl.isPureReactComponent = !0));
  var nl = Array.isArray;
  function $() {}
  var it = { H: null, A: null, T: null, S: null },
    Ql = Object.prototype.hasOwnProperty;
  function Tl(r, p, B) {
    var Y = B.ref;
    return {
      $$typeof: d,
      type: r,
      key: p,
      ref: Y !== void 0 ? Y : null,
      props: B,
    };
  }
  function El(r, p) {
    return Tl(r.type, p, r.props);
  }
  function il(r) {
    return typeof r == "object" && r !== null && r.$$typeof === d;
  }
  function ga(r) {
    var p = { "=": "=0", ":": "=2" };
    return (
      "$" +
      r.replace(/[=:]/g, function (B) {
        return p[B];
      })
    );
  }
  var Fa = /\/+/g;
  function Ht(r, p) {
    return typeof r == "object" && r !== null && r.key != null
      ? ga("" + r.key)
      : p.toString(36);
  }
  function R(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (
          (typeof r.status == "string"
            ? r.then($, $)
            : ((r.status = "pending"),
              r.then(
                function (p) {
                  r.status === "pending" &&
                    ((r.status = "fulfilled"), (r.value = p));
                },
                function (p) {
                  r.status === "pending" &&
                    ((r.status = "rejected"), (r.reason = p));
                },
              )),
          r.status)
        ) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw r.reason;
        }
    }
    throw r;
  }
  function X(r, p, B, Y, at) {
    var et = typeof r;
    (et === "undefined" || et === "boolean") && (r = null);
    var ct = !1;
    if (r === null) ct = !0;
    else
      switch (et) {
        case "bigint":
        case "string":
        case "number":
          ct = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case d:
            case E:
              ct = !0;
              break;
            case A:
              return ((ct = r._init), X(ct(r._payload), p, B, Y, at));
          }
      }
    if (ct)
      return (
        (at = at(r)),
        (ct = Y === "" ? "." + Ht(r, 0) : Y),
        nl(at)
          ? ((B = ""),
            ct != null && (B = ct.replace(Fa, "$&/") + "/"),
            X(at, p, B, "", function (la) {
              return la;
            }))
          : at != null &&
            (il(at) &&
              (at = El(
                at,
                B +
                  (at.key == null || (r && r.key === at.key)
                    ? ""
                    : ("" + at.key).replace(Fa, "$&/") + "/") +
                  ct,
              )),
            p.push(at)),
        1
      );
    ct = 0;
    var H = Y === "" ? "." : Y + ":";
    if (nl(r))
      for (var Z = 0; Z < r.length; Z++)
        ((Y = r[Z]), (et = H + Ht(Y, Z)), (ct += X(Y, p, B, et, at)));
    else if (((Z = yt(r)), typeof Z == "function"))
      for (r = Z.call(r), Z = 0; !(Y = r.next()).done;)
        ((Y = Y.value), (et = H + Ht(Y, Z++)), (ct += X(Y, p, B, et, at)));
    else if (et === "object") {
      if (typeof r.then == "function") return X(R(r), p, B, Y, at);
      throw (
        (p = String(r)),
        Error(
          "Objects are not valid as a React child (found: " +
            (p === "[object Object]"
              ? "object with keys {" + Object.keys(r).join(", ") + "}"
              : p) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return ct;
  }
  function L(r, p, B) {
    if (r == null) return r;
    var Y = [],
      at = 0;
    return (
      X(r, Y, "", "", function (et) {
        return p.call(B, et, at++);
      }),
      Y
    );
  }
  function gt(r) {
    if (r._status === -1) {
      var p = r._result,
        B = p();
      (B.then(
        function (Y) {
          (r._status === 0 || r._status === -1) &&
            ((r._status = 1),
            (r._result = Y),
            B.status === void 0 && ((B.status = "fulfilled"), (B.value = Y)));
        },
        function (Y) {
          (r._status === 0 || r._status === -1) &&
            ((r._status = 2),
            (r._result = Y),
            B.status === void 0 && ((B.status = "rejected"), (B.reason = Y)));
        },
      ),
        r._status === -1 && ((r._status = 0), (r._result = B)));
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var st =
    typeof reportError == "function"
      ? reportError
      : function (r) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var p = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof r == "object" &&
                r !== null &&
                typeof r.message == "string"
                  ? String(r.message)
                  : String(r),
              error: r,
            });
            if (!window.dispatchEvent(p)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", r);
            return;
          }
          console.error(r);
        };
  function Ul(r) {
    var p = it.T,
      B = {};
    ((B.types = p !== null ? p.types : null), (it.T = B));
    try {
      var Y = r(),
        at = it.S;
      (at !== null && at(B, Y),
        typeof Y == "object" &&
          Y !== null &&
          typeof Y.then == "function" &&
          Y.then($, st));
    } catch (et) {
      st(et);
    } finally {
      (p !== null && B.types !== null && (p.types = B.types), (it.T = p));
    }
  }
  function ta(r) {
    var p = it.T;
    if (p !== null) {
      var B = p.types;
      B === null ? (p.types = [r]) : B.indexOf(r) === -1 && B.push(r);
    } else Ul(ta.bind(null, r));
  }
  var Wa = {
    map: L,
    forEach: function (r, p, B) {
      L(
        r,
        function () {
          p.apply(this, arguments);
        },
        B,
      );
    },
    count: function (r) {
      var p = 0;
      return (
        L(r, function () {
          p++;
        }),
        p
      );
    },
    toArray: function (r) {
      return (
        L(r, function (p) {
          return p;
        }) || []
      );
    },
    only: function (r) {
      if (!il(r))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return r;
    },
  };
  return (
    (K.Activity = y),
    (K.Children = Wa),
    (K.Component = ul),
    (K.Fragment = N),
    (K.Profiler = _),
    (K.PureComponent = Yl),
    (K.StrictMode = s),
    (K.Suspense = V),
    (K.ViewTransition = M),
    (K.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = it),
    (K.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (r) {
        return it.H.useMemoCache(r);
      },
    }),
    (K.addTransitionType = ta),
    (K.cache = function (r) {
      return function () {
        return r.apply(null, arguments);
      };
    }),
    (K.cacheSignal = function () {
      return null;
    }),
    (K.cloneElement = function (r, p, B) {
      if (r == null)
        throw Error(
          "The argument must be a React element, but you passed " + r + ".",
        );
      var Y = rt({}, r.props),
        at = r.key;
      if (p != null)
        for (et in (p.key !== void 0 && (at = "" + p.key), p))
          !Ql.call(p, et) ||
            et === "key" ||
            et === "__self" ||
            et === "__source" ||
            (et === "ref" && p.ref === void 0) ||
            (Y[et] = p[et]);
      var et = arguments.length - 2;
      if (et === 1) Y.children = B;
      else if (1 < et) {
        for (var ct = Array(et), H = 0; H < et; H++) ct[H] = arguments[H + 2];
        Y.children = ct;
      }
      return Tl(r.type, at, Y);
    }),
    (K.createContext = function (r) {
      return (
        (r = {
          $$typeof: W,
          _currentValue: r,
          _currentValue2: r,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (r.Provider = r),
        (r.Consumer = { $$typeof: j, _context: r }),
        r
      );
    }),
    (K.createElement = function (r, p, B) {
      var Y,
        at = {},
        et = null;
      if (p != null)
        for (Y in (p.key !== void 0 && (et = "" + p.key), p))
          Ql.call(p, Y) &&
            Y !== "key" &&
            Y !== "__self" &&
            Y !== "__source" &&
            (at[Y] = p[Y]);
      var ct = arguments.length - 2;
      if (ct === 1) at.children = B;
      else if (1 < ct) {
        for (var H = Array(ct), Z = 0; Z < ct; Z++) H[Z] = arguments[Z + 2];
        at.children = H;
      }
      if (r && r.defaultProps)
        for (Y in ((ct = r.defaultProps), ct))
          at[Y] === void 0 && (at[Y] = ct[Y]);
      return Tl(r, et, at);
    }),
    (K.createRef = function () {
      return { current: null };
    }),
    (K.forwardRef = function (r) {
      return { $$typeof: nt, render: r };
    }),
    (K.isValidElement = il),
    (K.lazy = function (r) {
      return { $$typeof: A, _payload: { _status: -1, _result: r }, _init: gt };
    }),
    (K.memo = function (r, p) {
      return { $$typeof: Q, type: r, compare: p === void 0 ? null : p };
    }),
    (K.startTransition = Ul),
    (K.unstable_useCacheRefresh = function () {
      return it.H.useCacheRefresh();
    }),
    (K.use = function (r) {
      return it.H.use(r);
    }),
    (K.useActionState = function (r, p, B) {
      return it.H.useActionState(r, p, B);
    }),
    (K.useCallback = function (r, p) {
      return it.H.useCallback(r, p);
    }),
    (K.useContext = function (r) {
      return it.H.useContext(r);
    }),
    (K.useDebugValue = function () {}),
    (K.useDeferredValue = function (r, p) {
      return it.H.useDeferredValue(r, p);
    }),
    (K.useEffect = function (r, p) {
      return it.H.useEffect(r, p);
    }),
    (K.useEffectEvent = function (r) {
      return it.H.useEffectEvent(r);
    }),
    (K.useId = function () {
      return it.H.useId();
    }),
    (K.useImperativeHandle = function (r, p, B) {
      return it.H.useImperativeHandle(r, p, B);
    }),
    (K.useInsertionEffect = function (r, p) {
      return it.H.useInsertionEffect(r, p);
    }),
    (K.useLayoutEffect = function (r, p) {
      return it.H.useLayoutEffect(r, p);
    }),
    (K.useMemo = function (r, p) {
      return it.H.useMemo(r, p);
    }),
    (K.useOptimistic = function (r, p) {
      return it.H.useOptimistic(r, p);
    }),
    (K.useReducer = function (r, p, B) {
      return it.H.useReducer(r, p, B);
    }),
    (K.useRef = function (r) {
      return it.H.useRef(r);
    }),
    (K.useState = function (r) {
      return it.H.useState(r);
    }),
    (K.useSyncExternalStore = function (r, p, B) {
      return it.H.useSyncExternalStore(r, p, B);
    }),
    (K.useTransition = function () {
      return it.H.useTransition();
    }),
    (K.version = "19.3.1"),
    K
  );
}
var im;
function Us() {
  return (im || ((im = 1), (bs.exports = Ty())), bs.exports);
}
var Yt = Us(),
  zs = { exports: {} },
  nn = {},
  Os = { exports: {} },
  As = {};
var cm;
function Ey() {
  return (
    cm ||
      ((cm = 1),
      (function (d) {
        function E(R, X) {
          var L = R.length;
          R.push(X);
          t: for (; 0 < L;) {
            var gt = (L - 1) >>> 1,
              st = R[gt];
            if (0 < _(st, X)) ((R[gt] = X), (R[L] = st), (L = gt));
            else break t;
          }
        }
        function N(R) {
          return R.length === 0 ? null : R[0];
        }
        function s(R) {
          if (R.length === 0) return null;
          var X = R[0],
            L = R.pop();
          if (L !== X) {
            R[0] = L;
            t: for (var gt = 0, st = R.length, Ul = st >>> 1; gt < Ul;) {
              var ta = 2 * (gt + 1) - 1,
                Wa = R[ta],
                r = ta + 1,
                p = R[r];
              if (0 > _(Wa, L))
                r < st && 0 > _(p, Wa)
                  ? ((R[gt] = p), (R[r] = L), (gt = r))
                  : ((R[gt] = Wa), (R[ta] = L), (gt = ta));
              else if (r < st && 0 > _(p, L))
                ((R[gt] = p), (R[r] = L), (gt = r));
              else break t;
            }
          }
          return X;
        }
        function _(R, X) {
          var L = R.sortIndex - X.sortIndex;
          return L !== 0 ? L : R.id - X.id;
        }
        if (
          ((d.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var j = performance;
          d.unstable_now = function () {
            return j.now();
          };
        } else {
          var W = Date,
            nt = W.now();
          d.unstable_now = function () {
            return W.now() - nt;
          };
        }
        var V = [],
          Q = [],
          A = 1,
          y = null,
          M = 3,
          q = !1,
          yt = !1,
          zt = !1,
          rt = !1,
          Sl = typeof setTimeout == "function" ? setTimeout : null,
          ul = typeof clearTimeout == "function" ? clearTimeout : null,
          Ja = typeof setImmediate < "u" ? setImmediate : null;
        function Yl(R) {
          for (var X = N(Q); X !== null;) {
            if (X.callback === null) s(Q);
            else if (X.startTime <= R)
              (s(Q), (X.sortIndex = X.expirationTime), E(V, X));
            else break;
            X = N(Q);
          }
        }
        function Gl(R) {
          if (((zt = !1), Yl(R), !yt))
            if (N(V) !== null) ((yt = !0), nl || ((nl = !0), il()));
            else {
              var X = N(Q);
              X !== null && Ht(Gl, X.startTime - R);
            }
        }
        var nl = !1,
          $ = -1,
          it = 5,
          Ql = -1;
        function Tl() {
          return rt ? !0 : !(d.unstable_now() - Ql < it);
        }
        function El() {
          if (((rt = !1), nl)) {
            var R = d.unstable_now();
            Ql = R;
            var X = !0;
            try {
              t: {
                ((yt = !1), zt && ((zt = !1), ul($), ($ = -1)), (q = !0));
                var L = M;
                try {
                  l: {
                    for (
                      Yl(R), y = N(V);
                      y !== null && !(y.expirationTime > R && Tl());
                    ) {
                      var gt = y.callback;
                      if (typeof gt == "function") {
                        ((y.callback = null), (M = y.priorityLevel));
                        var st = gt(y.expirationTime <= R);
                        if (((R = d.unstable_now()), typeof st == "function")) {
                          ((y.callback = st), Yl(R), (X = !0));
                          break l;
                        }
                        (y === N(V) && s(V), Yl(R));
                      } else s(V);
                      y = N(V);
                    }
                    if (y !== null) X = !0;
                    else {
                      var Ul = N(Q);
                      (Ul !== null && Ht(Gl, Ul.startTime - R), (X = !1));
                    }
                  }
                  break t;
                } finally {
                  ((y = null), (M = L), (q = !1));
                }
                X = void 0;
              }
            } finally {
              X ? il() : (nl = !1);
            }
          }
        }
        var il;
        if (typeof Ja == "function")
          il = function () {
            Ja(El);
          };
        else if (typeof MessageChannel < "u") {
          var ga = new MessageChannel(),
            Fa = ga.port2;
          ((ga.port1.onmessage = El),
            (il = function () {
              Fa.postMessage(null);
            }));
        } else
          il = function () {
            Sl(El, 0);
          };
        function Ht(R, X) {
          $ = Sl(function () {
            R(d.unstable_now());
          }, X);
        }
        ((d.unstable_IdlePriority = 5),
          (d.unstable_ImmediatePriority = 1),
          (d.unstable_LowPriority = 4),
          (d.unstable_NormalPriority = 3),
          (d.unstable_Profiling = null),
          (d.unstable_UserBlockingPriority = 2),
          (d.unstable_cancelCallback = function (R) {
            R.callback = null;
          }),
          (d.unstable_forceFrameRate = function (R) {
            0 > R || 125 < R
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (it = 0 < R ? Math.floor(1e3 / R) : 5);
          }),
          (d.unstable_getCurrentPriorityLevel = function () {
            return M;
          }),
          (d.unstable_next = function (R) {
            switch (M) {
              case 1:
              case 2:
              case 3:
                var X = 3;
                break;
              default:
                X = M;
            }
            var L = M;
            M = X;
            try {
              return R();
            } finally {
              M = L;
            }
          }),
          (d.unstable_requestPaint = function () {
            rt = !0;
          }),
          (d.unstable_runWithPriority = function (R, X) {
            switch (R) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                R = 3;
            }
            var L = M;
            M = R;
            try {
              return X();
            } finally {
              M = L;
            }
          }),
          (d.unstable_scheduleCallback = function (R, X, L) {
            var gt = d.unstable_now();
            switch (
              (typeof L == "object" && L !== null
                ? ((L = L.delay),
                  (L = typeof L == "number" && 0 < L ? gt + L : gt))
                : (L = gt),
              R)
            ) {
              case 1:
                var st = -1;
                break;
              case 2:
                st = 250;
                break;
              case 5:
                st = 1073741823;
                break;
              case 4:
                st = 1e4;
                break;
              default:
                st = 5e3;
            }
            return (
              (st = L + st),
              (R = {
                id: A++,
                callback: X,
                priorityLevel: R,
                startTime: L,
                expirationTime: st,
                sortIndex: -1,
              }),
              L > gt
                ? ((R.sortIndex = L),
                  E(Q, R),
                  N(V) === null &&
                    R === N(Q) &&
                    (zt ? (ul($), ($ = -1)) : (zt = !0), Ht(Gl, L - gt)))
                : ((R.sortIndex = st),
                  E(V, R),
                  yt || q || ((yt = !0), nl || ((nl = !0), il()))),
              R
            );
          }),
          (d.unstable_shouldYield = Tl),
          (d.unstable_wrapCallback = function (R) {
            var X = M;
            return function () {
              var L = M;
              M = X;
              try {
                return R.apply(this, arguments);
              } finally {
                M = L;
              }
            };
          }));
      })(As)),
    As
  );
}
var fm;
function by() {
  return (fm || ((fm = 1), (Os.exports = Ey())), Os.exports);
}
var Ns = { exports: {} },
  wt = {};
var sm;
function zy() {
  if (sm) return wt;
  sm = 1;
  var d = Us();
  function E(A) {
    var y = "https://react.dev/errors/" + A;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var M = 2; M < arguments.length; M++)
        y += "&args[]=" + encodeURIComponent(arguments[M]);
    }
    return (
      "Minified React error #" +
      A +
      "; visit " +
      y +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function N() {}
  var s = {
      d: {
        f: N,
        r: function () {
          throw Error(E(522));
        },
        D: N,
        C: N,
        L: N,
        m: N,
        X: N,
        S: N,
        M: N,
      },
      p: 0,
      findDOMNode: null,
    },
    _ = Symbol.for("react.portal"),
    j = Symbol.for("react.recoverable"),
    W = Symbol.for("react.optimistic_key");
  function nt(A, y, M) {
    var q =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: q == null ? null : q === W ? W : "" + q,
      children: A,
      containerInfo: y,
      implementation: M,
    };
  }
  var V = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Q(A, y) {
    if (A === "font") return "";
    if (typeof y == "string") return y === "use-credentials" ? y : "";
  }
  return (
    (wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s),
    (wt.browser = function (A) {
      return { $$typeof: j, _reason: A };
    }),
    (wt.createPortal = function (A, y) {
      var M =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!y || (y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11))
        throw Error(E(299));
      return nt(A, y, null, M);
    }),
    (wt.flushSync = function (A) {
      var y = V.T,
        M = s.p;
      try {
        if (((V.T = null), (s.p = 2), A)) return A();
      } finally {
        ((V.T = y), (s.p = M), s.d.f());
      }
    }),
    (wt.preconnect = function (A, y) {
      typeof A == "string" &&
        (y
          ? ((y = y.crossOrigin),
            (y =
              typeof y == "string"
                ? y === "use-credentials"
                  ? y
                  : ""
                : void 0))
          : (y = null),
        s.d.C(A, y));
    }),
    (wt.prefetchDNS = function (A) {
      typeof A == "string" && s.d.D(A);
    }),
    (wt.preinit = function (A, y) {
      if (typeof A == "string" && y && typeof y.as == "string") {
        var M = y.as,
          q = Q(M, y.crossOrigin),
          yt = typeof y.integrity == "string" ? y.integrity : void 0,
          zt = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
        M === "style"
          ? s.d.S(A, typeof y.precedence == "string" ? y.precedence : void 0, {
              crossOrigin: q,
              integrity: yt,
              fetchPriority: zt,
            })
          : M === "script" &&
            s.d.X(A, {
              crossOrigin: q,
              integrity: yt,
              fetchPriority: zt,
              nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            });
      }
    }),
    (wt.preinitModule = function (A, y) {
      if (typeof A == "string")
        if (typeof y == "object" && y !== null) {
          if (y.as == null || y.as === "script") {
            var M = Q(y.as, y.crossOrigin);
            s.d.M(A, {
              crossOrigin: M,
              integrity: typeof y.integrity == "string" ? y.integrity : void 0,
              nonce: typeof y.nonce == "string" ? y.nonce : void 0,
              fetchPriority:
                typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
            });
          }
        } else y == null && s.d.M(A);
    }),
    (wt.preload = function (A, y) {
      if (
        typeof A == "string" &&
        typeof y == "object" &&
        y !== null &&
        typeof y.as == "string"
      ) {
        var M = y.as,
          q = Q(M, y.crossOrigin);
        s.d.L(A, M, {
          crossOrigin: q,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          type: typeof y.type == "string" ? y.type : void 0,
          fetchPriority:
            typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
          referrerPolicy:
            typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
          imageSrcSet:
            typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
          imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
          media: typeof y.media == "string" ? y.media : void 0,
        });
      }
    }),
    (wt.preloadModule = function (A, y) {
      if (typeof A == "string")
        if (y) {
          var M = Q(y.as, y.crossOrigin);
          s.d.m(A, {
            as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
            crossOrigin: M,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority:
              typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
          });
        } else s.d.m(A);
    }),
    (wt.requestFormReset = function (A) {
      s.d.r(A);
    }),
    (wt.unstable_batchedUpdates = function (A, y) {
      return A(y);
    }),
    (wt.useFormState = function (A, y, M) {
      return V.H.useFormState(A, y, M);
    }),
    (wt.useFormStatus = function () {
      return V.H.useHostTransitionStatus();
    }),
    (wt.version = "19.3.1"),
    wt
  );
}
var om;
function Oy() {
  if (om) return Ns.exports;
  om = 1;
  function d() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d);
      } catch (E) {
        console.error(E);
      }
  }
  return (d(), (Ns.exports = zy()), Ns.exports);
}
var rm;
function Ay() {
  if (rm) return nn;
  rm = 1;
  var d = by(),
    E = Us(),
    N = Oy();
  function s(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        l += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      l +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function _(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function j(t) {
    for (var l = t, a = l; a && !a.alternate;)
      ((l = a), (l.flags & 4098) !== 0 && (t = l.return), (a = l.return));
    for (; l.return;) l = l.return;
    return l.tag === 3 ? t : null;
  }
  function W(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (
        (l === null && ((t = t.alternate), t !== null && (l = t.memoizedState)),
        l !== null)
      )
        return l.dehydrated;
    }
    return null;
  }
  function nt(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if (
        (l === null && ((t = t.alternate), t !== null && (l = t.memoizedState)),
        l !== null)
      )
        return l.dehydrated;
    }
    return null;
  }
  function V(t) {
    if (j(t) !== t) throw Error(s(188));
  }
  function Q(t) {
    var l = t.alternate;
    if (!l) {
      if (((l = j(t)), l === null)) throw Error(s(188));
      return l !== t ? null : t;
    }
    for (var a = t, e = l; ;) {
      var u = a.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (((e = u.return), e !== null)) {
          a = e;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n;) {
          if (n === a) return (V(u), t);
          if (n === e) return (V(u), l);
          n = n.sibling;
        }
        throw Error(s(188));
      }
      if (a.return !== e.return) ((a = u), (e = n));
      else {
        for (var i = !1, c = u.child; c;) {
          if (c === a) {
            ((i = !0), (a = u), (e = n));
            break;
          }
          if (c === e) {
            ((i = !0), (e = u), (a = n));
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c;) {
            if (c === a) {
              ((i = !0), (a = n), (e = u));
              break;
            }
            if (c === e) {
              ((i = !0), (e = n), (a = u));
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(s(189));
        }
      }
      if (a.alternate !== e) throw Error(s(190));
    }
    if (a.tag !== 3) throw Error(s(188));
    return a.stateNode.current === a ? t : l;
  }
  function A(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null;) {
      if (((l = A(t)), l !== null)) return l;
      t = t.sibling;
    }
    return null;
  }
  function y(t, l, a, e, u, n) {
    for (; t !== null;) {
      if (
        ((t.tag === 5 || t.tag === 27 || t.tag === 6) && a(t, e, u, n)) ||
        ((t.tag !== 22 || t.memoizedState === null) &&
          (l || (t.tag !== 5 && t.tag !== 27)) &&
          y(t.child, l, a, e, u, n))
      )
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function M(t) {
    for (t = t.return; t !== null;) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function q(t) {
    var l = !1;
    for (
      t = t.return;
      t !== null &&
      (t.tag === 4 && (l = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27));
    )
      t = t.return;
    return l;
  }
  function yt(t) {
    var l = [null, null],
      a = M(t);
    return (a === null || zt(l, t, a.child, { foundSelf: !1 }), l);
  }
  function zt(t, l, a, e) {
    for (; a !== null;) {
      if (a === l) e.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (e.foundSelf) return ((t[1] = a), !0);
        t[0] = a;
      } else if (
        (a.tag !== 22 || a.memoizedState === null) &&
        zt(t, l, a.child, e)
      )
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function rt(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(s(559));
    }
  }
  var Sl = null,
    ul = null;
  function Ja(t, l, a) {
    return t === a ? !0 : t === l ? ((Sl = t), !0) : !1;
  }
  function Yl(t, l, a) {
    return t === a
      ? ((ul = t), !1)
      : t === l
        ? (ul !== null && (Sl = t), !0)
        : !1;
  }
  function Gl(t) {
    if (t === null) return null;
    do t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function nl(t, l, a) {
    for (var e = 0, u = t; u; u = a(u)) e++;
    u = 0;
    for (var n = l; n; n = a(n)) u++;
    for (; 0 < e - u;) ((t = a(t)), e--);
    for (; 0 < u - e;) ((l = a(l)), u--);
    for (; e--;) {
      if (t === l || (l !== null && t === l.alternate)) return t;
      ((t = a(t)), (l = a(l)));
    }
    return null;
  }
  var $ = Object.assign,
    it = Symbol.for("react.element"),
    Ql = Symbol.for("react.transitional.element"),
    Tl = Symbol.for("react.portal"),
    El = Symbol.for("react.fragment"),
    il = Symbol.for("react.strict_mode"),
    ga = Symbol.for("react.profiler"),
    Fa = Symbol.for("react.consumer"),
    Ht = Symbol.for("react.context"),
    R = Symbol.for("react.forward_ref"),
    X = Symbol.for("react.suspense"),
    L = Symbol.for("react.suspense_list"),
    gt = Symbol.for("react.memo"),
    st = Symbol.for("react.lazy"),
    Ul = Symbol.for("react.activity"),
    ta = Symbol.for("react.legacy_hidden"),
    Wa = Symbol.for("react.memo_cache_sentinel"),
    r = Symbol.for("react.view_transition"),
    p = Symbol.for("react.recoverable"),
    B = Symbol.iterator;
  function Y(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (B && t[B]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var at = Symbol.for("react.client.reference");
  function et(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === at ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case El:
        return "Fragment";
      case ga:
        return "Profiler";
      case il:
        return "StrictMode";
      case X:
        return "Suspense";
      case L:
        return "SuspenseList";
      case Ul:
        return "Activity";
      case r:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Tl:
          return "Portal";
        case Ht:
          return t.displayName || "Context";
        case Fa:
          return (t._context.displayName || "Context") + ".Consumer";
        case R:
          var l = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = l.displayName || l.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case gt:
          return (
            (l = t.displayName || null),
            l !== null ? l : et(t.type) || "Memo"
          );
        case st:
          ((l = t._payload), (t = t._init));
          try {
            return et(t(l));
          } catch {}
      }
    return null;
  }
  var ct = Array.isArray,
    H = E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Z = N.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    la = { pending: !1, data: null, method: null, action: null },
    Yi = [],
    Te = -1;
  function Xl(t) {
    return { current: t };
  }
  function Gt(t) {
    0 > Te || ((t.current = Yi[Te]), (Yi[Te] = null), Te--);
  }
  function Tt(t, l) {
    (Te++, (Yi[Te] = t.current), (t.current = l));
  }
  var Ll = Xl(null),
    ou = Xl(null),
    Sa = Xl(null),
    fn = Xl(null);
  function sn(t, l) {
    switch ((Tt(Sa, l), Tt(ou, t), Tt(Ll, null), l.nodeType)) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? d0(t) : 0;
        break;
      default:
        if (((t = l.tagName), (l = l.namespaceURI)))
          ((l = d0(l)), (t = m0(l, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (Gt(Ll), Tt(Ll, t));
  }
  function Ee() {
    (Gt(Ll), Gt(ou), Gt(Sa));
  }
  function Gi(t) {
    var l = t.memoizedState;
    (l !== null && ((cu._currentValue = l.memoizedState), Tt(fn, t)),
      (l = Ll.current));
    var a = m0(l, t.type);
    l !== a && (Tt(ou, t), Tt(Ll, a));
  }
  function on(t) {
    (ou.current === t && (Gt(Ll), Gt(ou)),
      fn.current === t && (Gt(fn), (cu._currentValue = la)));
  }
  var Qi, Cs;
  function Ta(t) {
    if (Qi === void 0)
      try {
        throw Error();
      } catch (a) {
        var l = a.stack.trim().match(/\n( *(at )?)/);
        ((Qi = (l && l[1]) || ""),
          (Cs =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Qi +
      t +
      Cs
    );
  }
  var Xi = !1;
  function Li(t, l) {
    if (!t || Xi) return "";
    Xi = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var e = {
        DetermineComponentFrameRoot: function () {
          try {
            if (l) {
              var O = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(O.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(O, []);
                } catch (D) {
                  var m = D;
                }
                Reflect.construct(t, [], O);
              } else {
                try {
                  O.call();
                } catch (D) {
                  m = D;
                }
                O = !1;
                try {
                  var T = Object.getOwnPropertyDescriptor(t.prototype, "props");
                  (Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (O = !0),
                    new t());
                } finally {
                  O &&
                    (T !== void 0
                      ? Object.defineProperty(t.prototype, "props", T)
                      : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (D) {
                m = D;
              }
              (O = t()) &&
                typeof O.catch == "function" &&
                O.catch(function () {});
            }
          } catch (D) {
            if (D && m && typeof D.stack == "string") return [D.stack, m.stack];
          }
          return [null, null];
        },
      };
      e.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        e.DetermineComponentFrameRoot,
        "name",
      );
      u &&
        u.configurable &&
        Object.defineProperty(e.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var n = e.DetermineComponentFrameRoot(),
        i = n[0],
        c = n[1];
      if (i && c) {
        var f = i.split(`
`),
          v = c.split(`
`);
        for (
          u = e = 0;
          e < f.length && !f[e].includes("DetermineComponentFrameRoot");
        )
          e++;
        for (; u < v.length && !v[u].includes("DetermineComponentFrameRoot");)
          u++;
        if (e === f.length || u === v.length)
          for (
            e = f.length - 1, u = v.length - 1;
            1 <= e && 0 <= u && f[e] !== v[u];
          )
            u--;
        for (; 1 <= e && 0 <= u; e--, u--)
          if (f[e] !== v[u]) {
            if (e !== 1 || u !== 1)
              do
                if ((e--, u--, 0 > u || f[e] !== v[u])) {
                  var b =
                    `
` + f[e].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      b.includes("<anonymous>") &&
                      (b = b.replace("<anonymous>", t.displayName)),
                    b
                  );
                }
              while (1 <= e && 0 <= u);
            break;
          }
      }
    } finally {
      ((Xi = !1), (Error.prepareStackTrace = a));
    }
    return (a = t ? t.displayName || t.name : "") ? Ta(a) : "";
  }
  function bm(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ta(t.type);
      case 16:
        return Ta("Lazy");
      case 13:
        return t.child !== l && l !== null
          ? Ta("Suspense Fallback")
          : Ta("Suspense");
      case 19:
        return Ta("SuspenseList");
      case 0:
      case 15:
        return Li(t.type, !1);
      case 11:
        return Li(t.type.render, !1);
      case 1:
        return Li(t.type, !0);
      case 31:
        return Ta("Activity");
      case 30:
        return Ta("ViewTransition");
      default:
        return "";
    }
  }
  function Hs(t) {
    try {
      var l = "",
        a = null;
      do ((l += bm(t, a)), (a = t), (t = t.return));
      while (t);
      return l;
    } catch (e) {
      return (
        `
Error generating stack: ` +
        e.message +
        `
` +
        e.stack
      );
    }
  }
  var Vi = Object.prototype.hasOwnProperty,
    Zi = d.unstable_scheduleCallback,
    Ki = d.unstable_cancelCallback,
    zm = d.unstable_shouldYield,
    Om = d.unstable_requestPaint,
    cl = d.unstable_now,
    Am = d.unstable_getCurrentPriorityLevel,
    xs = d.unstable_ImmediatePriority,
    js = d.unstable_UserBlockingPriority,
    rn = d.unstable_NormalPriority,
    Nm = d.unstable_LowPriority,
    qs = d.unstable_IdlePriority,
    _m = d.log,
    pm = d.unstable_setDisableYieldValue,
    ru = null,
    fl = null;
  function Ea(t) {
    if (
      (typeof _m == "function" && pm(t),
      fl && typeof fl.setStrictMode == "function")
    )
      try {
        fl.setStrictMode(ru, t);
      } catch {}
  }
  var sl = Math.clz32 ? Math.clz32 : Rm,
    Mm = Math.log,
    Dm = Math.LN2;
  function Rm(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Mm(t) / Dm) | 0)) | 0);
  }
  var dn = 256,
    mn = 262144,
    hn = 4194304;
  function $a(t) {
    var l = t & 42;
    if (l !== 0) return l;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function vn(t, l, a) {
    var e = t.pendingLanes;
    if (e === 0) return 0;
    var u = 0,
      n = t.suspendedLanes,
      i = t.pingedLanes;
    t = t.warmLanes;
    var c = e & 134217727;
    return (
      c !== 0
        ? ((e = c & ~n),
          e !== 0
            ? (u = $a(e))
            : ((i &= c),
              i !== 0
                ? (u = $a(i))
                : a || ((a = c & ~t), a !== 0 && (u = $a(a)))))
        : ((c = e & ~n),
          c !== 0
            ? (u = $a(c))
            : i !== 0
              ? (u = $a(i))
              : a || ((a = e & ~t), a !== 0 && (u = $a(a)))),
      u === 0
        ? 0
        : l !== 0 &&
            l !== u &&
            (l & n) === 0 &&
            ((n = u & -u),
            (a = l & -l),
            n >= a || (n === 32 && (a & 4194048) !== 0))
          ? l
          : u
    );
  }
  function du(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function Bs(t, l) {
    (l & 8) !== 0 && (l |= l & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= l; 0 < a;) {
        var e = 31 - sl(a),
          u = 1 << e;
        ((l |= t[e]), (a &= ~u));
      }
    return l;
  }
  function Um(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ys() {
    var t = hn;
    return ((hn <<= 1), (hn & 62914560) === 0 && (hn = 4194304), t);
  }
  function wi(t) {
    for (var l = [], a = 0; 31 > a; a++) l.push(t);
    return l;
  }
  function mu(t, l) {
    ((t.pendingLanes |= l),
      l !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function Cm(t, l, a, e, u, n) {
    var i = t.pendingLanes;
    ((t.pendingLanes = a),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= a),
      (t.entangledLanes &= a),
      (t.errorRecoveryDisabledLanes &= a),
      (t.shellSuspendCounter = 0));
    var c = t.entanglements,
      f = t.expirationTimes,
      v = t.hiddenUpdates;
    for (a = i & ~a; 0 < a;) {
      var b = 31 - sl(a),
        O = 1 << b;
      ((c[b] = 0), (f[b] = -1));
      var m = v[b];
      if (m !== null)
        for (v[b] = null, b = 0; b < m.length; b++) {
          var T = m[b];
          T !== null && (T.lane &= -536870913);
        }
      a &= ~O;
    }
    (e !== 0 && Gs(t, e, 0),
      n !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(i & ~l)));
  }
  function Gs(t, l, a) {
    ((t.pendingLanes |= l), (t.suspendedLanes &= ~l));
    var e = 31 - sl(l);
    ((t.entangledLanes |= l),
      (t.entanglements[e] = t.entanglements[e] | 1073741824 | (a & 261930)));
  }
  function Qs(t, l) {
    var a = (t.entangledLanes |= l);
    for (t = t.entanglements; a;) {
      var e = 31 - sl(a),
        u = 1 << e;
      ((u & l) | (t[e] & l) && (t[e] |= l), (a &= ~u));
    }
  }
  function Xs(t, l) {
    var a = l & -l;
    return (
      (a = (a & 42) !== 0 ? 1 : Ji(a)),
      (a & (t.suspendedLanes | l)) !== 0 ? 0 : a
    );
  }
  function Ji(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Fi(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Ls() {
    var t = Z.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : $0(t.type));
  }
  function Vs(t, l) {
    var a = Z.p;
    try {
      return ((Z.p = t), l());
    } finally {
      Z.p = a;
    }
  }
  var aa = Math.random().toString(36).slice(2),
    Qt = "__reactFiber$" + aa,
    kt = "__reactProps$" + aa,
    be = "__reactContainer$" + aa,
    Zs = "__reactEvents$" + aa,
    Hm = "__reactListeners$" + aa,
    xm = "__reactHandles$" + aa,
    Ks = "__reactResources$" + aa,
    hu = "__reactMarker$" + aa,
    yn = "__reactLoad$" + aa;
  function gn(t) {
    (delete t[Qt], delete t[kt], delete t[Hm], delete t[xm]);
  }
  function Ia(t) {
    var l;
    if ((l = t[Qt])) return l;
    for (var a = t.parentNode; a;) {
      if ((l = a[be] || a[Qt])) {
        if (
          ((a = l.alternate),
          l.child !== null || (a !== null && a.child !== null))
        )
          for (t = R0(t); t !== null;) {
            if ((a = t[Qt])) return a;
            t = R0(t);
          }
        return l;
      }
      ((t = a), (a = t.parentNode));
    }
    return null;
  }
  function ze(t) {
    if ((t = t[Qt] || t[be])) {
      var l = t.tag;
      if (
        l === 5 ||
        l === 6 ||
        l === 13 ||
        l === 31 ||
        l === 26 ||
        l === 27 ||
        l === 3
      )
        return t;
    }
    return null;
  }
  function vu(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(s(33));
  }
  function Oe(t) {
    var l = t[Ks];
    return (
      l ||
        (l = t[Ks] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      l
    );
  }
  function xt(t) {
    t[hu] = !0;
  }
  function ws(t) {
    t[yn] = void 0;
  }
  var Js = new Set(),
    Fs = {};
  function ka(t, l) {
    (Ae(t, l), Ae(t + "Capture", l));
  }
  function Ae(t, l) {
    for (Fs[t] = l, t = 0; t < l.length; t++) Js.add(l[t]);
  }
  var jm = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Ws = {},
    $s = {};
  function qm(t) {
    return Vi.call($s, t)
      ? !0
      : Vi.call(Ws, t)
        ? !1
        : jm.test(t)
          ? ($s[t] = !0)
          : ((Ws[t] = !0), !1);
  }
  var ut = !1;
  function Is() {
    var t = ut;
    return ((ut = !1), t);
  }
  function Sn(t, l, a) {
    if (qm(l))
      if (a === null) t.removeAttribute(l);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var e = l.toLowerCase().slice(0, 5);
            if (e !== "data-" && e !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, a);
      }
  }
  function Tn(t, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, a);
    }
  }
  function ea(t, l, a, e) {
    if (e === null) t.removeAttribute(a);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(l, a, e);
    }
  }
  function ol(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function ks(t) {
    var l = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (l === "checkbox" || l === "radio")
    );
  }
  function Bm(t, l, a) {
    var e = Object.getOwnPropertyDescriptor(t.constructor.prototype, l);
    if (
      !t.hasOwnProperty(l) &&
      typeof e < "u" &&
      typeof e.get == "function" &&
      typeof e.set == "function"
    ) {
      var u = e.get,
        n = e.set;
      return (
        Object.defineProperty(t, l, {
          configurable: !0,
          get: function () {
            return u.call(this);
          },
          set: function (i) {
            ((a = "" + i), n.call(this, i));
          },
        }),
        Object.defineProperty(t, l, { enumerable: e.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (i) {
            a = "" + i;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[l]);
          },
        }
      );
    }
  }
  function Wi(t) {
    if (!t._valueTracker) {
      var l = ks(t) ? "checked" : "value";
      t._valueTracker = Bm(t, l, "" + t[l]);
    }
  }
  function Ps(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var a = l.getValue(),
      e = "";
    return (
      t && (e = ks(t) ? (t.checked ? "true" : "false") : t.value),
      (t = e),
      t !== a ? (l.setValue(t), !0) : !1
    );
  }
  var Ym = /[\n"\\]/g;
  function bl(t) {
    return t.replace(Ym, function (l) {
      return "\\" + l.charCodeAt(0).toString(16) + " ";
    });
  }
  function $i(t, l, a, e, u, n, i, c) {
    ((t.name = ""),
      i != null &&
      typeof i != "function" &&
      typeof i != "symbol" &&
      typeof i != "boolean"
        ? (t.type = i)
        : t.removeAttribute("type"),
      l != null
        ? i === "number"
          ? ((l === 0 && t.value === "") || t.value != l) &&
            (t.value = "" + ol(l))
          : t.value !== "" + ol(l) && (t.value = "" + ol(l))
        : (i !== "submit" && i !== "reset") || t.removeAttribute("value"),
      l != null
        ? i === "number" && t.value == l
          ? Ii(t, ol(t.value))
          : Ii(t, ol(l))
        : a != null
          ? Ii(t, ol(a))
          : e != null && t.removeAttribute("value"),
      u == null && n != null && (t.defaultChecked = !!n),
      u != null &&
        (t.checked = u && typeof u != "function" && typeof u != "symbol"),
      c != null &&
      typeof c != "function" &&
      typeof c != "symbol" &&
      typeof c != "boolean"
        ? (t.name = "" + ol(c))
        : t.removeAttribute("name"));
  }
  function to(t, l, a, e, u, n, i, c) {
    if (
      (n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        typeof n != "boolean" &&
        (t.type = n),
      l != null || a != null)
    ) {
      if (!((n !== "submit" && n !== "reset") || l != null)) {
        Wi(t);
        return;
      }
      ((a = a != null ? "" + ol(a) : ""),
        (l = l != null ? "" + ol(l) : a),
        c || l === t.value || (t.value = l),
        (t.defaultValue = l));
    }
    ((e = e ?? u),
      (e = typeof e != "function" && typeof e != "symbol" && !!e),
      (t.checked = c ? t.checked : !!e),
      (t.defaultChecked = !!e),
      i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (t.name = i),
      Wi(t));
  }
  function Ii(t, l) {
    t.defaultValue !== "" + l && (t.defaultValue = "" + l);
  }
  function Ne(t, l, a, e) {
    if (((t = t.options), l)) {
      l = {};
      for (var u = 0; u < a.length; u++) l["$" + a[u]] = !0;
      for (a = 0; a < t.length; a++)
        ((u = l.hasOwnProperty("$" + t[a].value)),
          t[a].selected !== u && (t[a].selected = u),
          u && e && (t[a].defaultSelected = !0));
    } else {
      for (a = "" + ol(a), l = null, u = 0; u < t.length; u++) {
        if (t[u].value === a) {
          ((t[u].selected = !0), e && (t[u].defaultSelected = !0));
          return;
        }
        l !== null || t[u].disabled || (l = t[u]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function lo(t, l, a) {
    if (
      l != null &&
      ((l = "" + ol(l)), l !== t.value && (t.value = l), a == null)
    ) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = a != null ? "" + ol(a) : "";
  }
  function ao(t, l, a, e) {
    if (l == null) {
      if (e != null) {
        if (a != null) throw Error(s(92));
        if (ct(e)) {
          if (1 < e.length) throw Error(s(93));
          e = e[0];
        }
        a = e;
      }
      (a == null && (a = ""), (l = a));
    }
    ((a = ol(l)),
      (t.defaultValue = a),
      (e = t.textContent),
      e === a && e !== "" && e !== null && (t.value = e),
      Wi(t));
  }
  function _e(t, l) {
    if (l) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var Gm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function eo(t, l, a) {
    var e = l.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? e
        ? t.setProperty(l, "")
        : l === "float"
          ? (t.cssFloat = "")
          : (t[l] = "")
      : e
        ? t.setProperty(l, a)
        : typeof a != "number" || a === 0 || Gm.has(l)
          ? l === "float"
            ? (t.cssFloat = a)
            : (t[l] = ("" + a).trim())
          : (t[l] = a + "px");
  }
  function uo(t, l, a) {
    if (l != null && typeof l != "object") throw Error(s(62));
    if (((t = t.style), a != null)) {
      for (var e in a)
        !a.hasOwnProperty(e) ||
          (l != null && l.hasOwnProperty(e)) ||
          (e.indexOf("--") === 0
            ? t.setProperty(e, "")
            : e === "float"
              ? (t.cssFloat = "")
              : (t[e] = ""),
          (ut = !0));
      for (var u in l)
        ((e = l[u]),
          l.hasOwnProperty(u) && a[u] !== e && (eo(t, u, e), (ut = !0)));
    } else for (var n in l) l.hasOwnProperty(n) && eo(t, n, l[n]);
  }
  function ki(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Qm = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["maskType", "mask-type"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    Xm =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function En(t) {
    return Xm.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function Vl() {}
  var Pi = null;
  function tc(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var pe = null,
    Me = null;
  function no(t) {
    var l = ze(t);
    if (l && (t = l.stateNode)) {
      var a = t[kt] || null;
      t: switch (((t = l.stateNode), l.type)) {
        case "input":
          if (
            ($i(
              t,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
            ),
            (l = a.name),
            a.type === "radio" && l != null)
          ) {
            for (a = t; a.parentNode;) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + bl("" + l) + '"][type="radio"]',
              ),
                l = 0;
              l < a.length;
              l++
            ) {
              var e = a[l];
              if (e !== t && e.form === t.form) {
                var u = e[kt] || null;
                if (!u) throw Error(s(90));
                $i(
                  e,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name,
                );
              }
            }
            for (l = 0; l < a.length; l++)
              ((e = a[l]), e.form === t.form && Ps(e));
          }
          break t;
        case "textarea":
          lo(t, a.value, a.defaultValue);
          break t;
        case "select":
          ((l = a.value), l != null && Ne(t, !!a.multiple, l, !1));
      }
    }
  }
  var lc = !1;
  function io(t, l, a) {
    if (lc) return t(l, a);
    lc = !0;
    try {
      var e = t(l);
      return e;
    } finally {
      if (
        ((lc = !1),
        (pe !== null || Me !== null) &&
          (Ei(), pe && ((l = pe), (t = Me), (Me = pe = null), no(l), t)))
      )
        for (l = 0; l < t.length; l++) no(t[l]);
    }
  }
  function yu(t, l) {
    var a = t.stateNode;
    if (a === null) return null;
    var e = a[kt] || null;
    if (e === null) return null;
    a = e[l];
    t: switch (l) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((e = !e.disabled) ||
          ((t = t.type),
          (e = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !e));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function") throw Error(s(231, l, typeof a));
    return a;
  }
  var ua = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    ac = !1;
  if (ua)
    try {
      var gu = {};
      (Object.defineProperty(gu, "passive", {
        get: function () {
          ac = !0;
        },
      }),
        window.addEventListener("test", gu, gu),
        window.removeEventListener("test", gu, gu));
    } catch {
      ac = !1;
    }
  var ba = null,
    ec = null,
    bn = null;
  function co() {
    if (bn) return bn;
    var t,
      l = ec,
      a = l.length,
      e,
      u = "value" in ba ? ba.value : ba.textContent,
      n = u.length;
    for (t = 0; t < a && l[t] === u[t]; t++);
    var i = a - t;
    for (e = 1; e <= i && l[a - e] === u[n - e]; e++);
    return (bn = u.slice(t, 1 < e ? 1 - e : void 0));
  }
  function zn(t) {
    var l = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && l === 13 && (t = 13))
        : (t = l),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function On() {
    return !0;
  }
  function fo() {
    return !1;
  }
  function Ft(t) {
    function l(a, e, u, n, i) {
      ((this._reactName = a),
        (this._targetInst = u),
        (this.type = e),
        (this.nativeEvent = n),
        (this.target = i),
        (this.currentTarget = null));
      for (var c in t)
        t.hasOwnProperty(c) && ((a = t[c]), (this[c] = a ? a(n) : n[c]));
      return (
        (this.isDefaultPrevented = (
          n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1
        )
          ? On
          : fo),
        (this.isPropagationStopped = fo),
        this
      );
    }
    return (
      $(l.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = On));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = On));
        },
        persist: function () {},
        isPersistent: On,
      }),
      l
    );
  }
  var za = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    An = Ft(za),
    Su = $({}, za, { view: 0, detail: 0 }),
    Lm = Ft(Su),
    uc,
    nc,
    Tu,
    Nn = $({}, Su, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: cc,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== Tu &&
              (Tu && t.type === "mousemove"
                ? ((uc = t.screenX - Tu.screenX), (nc = t.screenY - Tu.screenY))
                : (nc = uc = 0),
              (Tu = t)),
            uc);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : nc;
      },
    }),
    so = Ft(Nn),
    Vm = $({}, Nn, { dataTransfer: 0 }),
    Zm = Ft(Vm),
    Km = $({}, Su, { relatedTarget: 0 }),
    ic = Ft(Km),
    wm = $({}, za, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Jm = Ft(wm),
    Fm = $({}, za, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    Wm = Ft(Fm),
    $m = $({}, za, { data: 0 }),
    oo = Ft($m),
    Im = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    km = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    Pm = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function th(t) {
    var l = this.nativeEvent;
    return l.getModifierState
      ? l.getModifierState(t)
      : (t = Pm[t])
        ? !!l[t]
        : !1;
  }
  function cc() {
    return th;
  }
  var lh = $({}, Su, {
      key: function (t) {
        if (t.key) {
          var l = Im[t.key] || t.key;
          if (l !== "Unidentified") return l;
        }
        return t.type === "keypress"
          ? ((t = zn(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? km[t.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: cc,
      charCode: function (t) {
        return t.type === "keypress" ? zn(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? zn(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    ah = Ft(lh),
    eh = $({}, Nn, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    ro = Ft(eh),
    uh = $({}, za, { submitter: 0 }),
    nh = Ft(uh),
    ih = $({}, Su, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: cc,
    }),
    ch = Ft(ih),
    fh = $({}, za, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    sh = Ft(fh),
    oh = $({}, Nn, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    rh = Ft(oh),
    dh = $({}, za, { newState: 0, oldState: 0, source: 0 }),
    mh = Ft(dh),
    hh = [9, 13, 27, 32],
    fc = ua && "CompositionEvent" in window,
    Eu = null;
  ua && "documentMode" in document && (Eu = document.documentMode);
  var vh = ua && "TextEvent" in window && !Eu,
    mo = ua && (!fc || (Eu && 8 < Eu && 11 >= Eu)),
    ho = " ",
    vo = !1;
  function yo(t, l) {
    switch (t) {
      case "keyup":
        return hh.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function go(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var De = !1;
  function yh(t, l) {
    switch (t) {
      case "compositionend":
        return go(l);
      case "keypress":
        return l.which !== 32 ? null : ((vo = !0), ho);
      case "textInput":
        return ((t = l.data), t === ho && vo ? null : t);
      default:
        return null;
    }
  }
  function gh(t, l) {
    if (De)
      return t === "compositionend" || (!fc && yo(t, l))
        ? ((t = co()), (bn = ec = ba = null), (De = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || (l.ctrlKey && l.altKey)) {
          if (l.char && 1 < l.char.length) return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return mo && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var Sh = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function So(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!Sh[t.type] : l === "textarea";
  }
  function To(t, l, a, e) {
    (pe ? (Me ? Me.push(e) : (Me = [e])) : (pe = e),
      (l = _i(l, "onChange")),
      0 < l.length &&
        ((a = new An("onChange", "change", null, a, e)),
        t.push({ event: a, listeners: l })));
  }
  var bu = null,
    zu = null;
  function Th(t) {
    i0(t, 0);
  }
  function _n(t) {
    var l = vu(t);
    if (Ps(l)) return t;
  }
  function Eo(t, l) {
    if (t === "change") return l;
  }
  var bo = !1;
  if (ua) {
    var sc;
    if (ua) {
      var oc = "oninput" in document;
      if (!oc) {
        var zo = document.createElement("div");
        (zo.setAttribute("oninput", "return;"),
          (oc = typeof zo.oninput == "function"));
      }
      sc = oc;
    } else sc = !1;
    bo = sc && (!document.documentMode || 9 < document.documentMode);
  }
  function Oo() {
    bu && (bu.detachEvent("onpropertychange", Ao), (zu = bu = null));
  }
  function Ao(t) {
    if (t.propertyName === "value" && _n(zu)) {
      var l = [];
      (To(l, zu, t, tc(t)), io(Th, l));
    }
  }
  function Eh(t, l, a) {
    t === "focusin"
      ? (Oo(), (bu = l), (zu = a), bu.attachEvent("onpropertychange", Ao))
      : t === "focusout" && Oo();
  }
  function bh(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return _n(zu);
  }
  function zh(t, l) {
    if (t === "click") return _n(l);
  }
  function Oh(t, l) {
    if (t === "input" || t === "change") return _n(l);
  }
  function Ah(t, l) {
    return (t === l && (t !== 0 || 1 / t === 1 / l)) || (t !== t && l !== l);
  }
  var rl = typeof Object.is == "function" ? Object.is : Ah;
  function Ou(t, l) {
    if (rl(t, l)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof l != "object" ||
      l === null
    )
      return !1;
    var a = Object.keys(t),
      e = Object.keys(l);
    if (a.length !== e.length) return !1;
    for (e = 0; e < a.length; e++) {
      var u = a[e];
      if (!Vi.call(l, u) || !rl(t[u], l[u])) return !1;
    }
    return !0;
  }
  function rc(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function No(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function _o(t, l) {
    var a = No(t);
    t = 0;
    for (var e; a;) {
      if (a.nodeType === 3) {
        if (((e = t + a.textContent.length), t <= l && e >= l))
          return { node: a, offset: l - t };
        t = e;
      }
      t: {
        for (; a;) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = No(a);
    }
  }
  function po(t, l) {
    return t && l
      ? t === l
        ? !0
        : t && t.nodeType === 3
          ? !1
          : l && l.nodeType === 3
            ? po(t, l.parentNode)
            : "contains" in t
              ? t.contains(l)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(l) & 16)
                : !1
      : !1;
  }
  function Mo(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var l = rc(t.document); l instanceof t.HTMLIFrameElement;) {
      try {
        var a = typeof l.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = l.contentWindow;
      else break;
      l = rc(t.document);
    }
    return l;
  }
  function dc(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      l &&
      ((l === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        l === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var Nh = ua && "documentMode" in document && 11 >= document.documentMode,
    Re = null,
    mc = null,
    Au = null,
    hc = !1;
  function Do(t, l, a) {
    var e =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    hc ||
      Re == null ||
      Re !== rc(e) ||
      ((e = Re),
      "selectionStart" in e && dc(e)
        ? (e = { start: e.selectionStart, end: e.selectionEnd })
        : ((e = (
            (e.ownerDocument && e.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (e = {
            anchorNode: e.anchorNode,
            anchorOffset: e.anchorOffset,
            focusNode: e.focusNode,
            focusOffset: e.focusOffset,
          })),
      (Au && Ou(Au, e)) ||
        ((Au = e),
        (e = _i(mc, "onSelect")),
        0 < e.length &&
          ((l = new An("onSelect", "select", null, l, a)),
          t.push({ event: l, listeners: e }),
          (l.target = Re))));
  }
  function Pa(t, l) {
    var a = {};
    return (
      (a[t.toLowerCase()] = l.toLowerCase()),
      (a["Webkit" + t] = "webkit" + l),
      (a["Moz" + t] = "moz" + l),
      a
    );
  }
  var Ue = {
      animationend: Pa("Animation", "AnimationEnd"),
      animationiteration: Pa("Animation", "AnimationIteration"),
      animationstart: Pa("Animation", "AnimationStart"),
      transitionrun: Pa("Transition", "TransitionRun"),
      transitionstart: Pa("Transition", "TransitionStart"),
      transitioncancel: Pa("Transition", "TransitionCancel"),
      transitionend: Pa("Transition", "TransitionEnd"),
    },
    vc = {},
    Ro = {};
  ua &&
    ((Ro = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Ue.animationend.animation,
      delete Ue.animationiteration.animation,
      delete Ue.animationstart.animation),
    "TransitionEvent" in window || delete Ue.transitionend.transition);
  function te(t) {
    if (vc[t]) return vc[t];
    if (!Ue[t]) return t;
    var l = Ue[t],
      a;
    for (a in l) if (l.hasOwnProperty(a) && a in Ro) return (vc[t] = l[a]);
    return t;
  }
  var Uo = te("animationend"),
    Co = te("animationiteration"),
    Ho = te("animationstart"),
    _h = te("transitionrun"),
    ph = te("transitionstart"),
    Mh = te("transitioncancel"),
    xo = te("transitionend"),
    jo = new Map(),
    yc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  yc.push("scrollEnd");
  function Cl(t, l) {
    (jo.set(t, l), ka(l, [t]));
  }
  var Dh = 0;
  function na(t, l) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (l.autoName !== null) return l.autoName;
    t = ql.identifierPrefix;
    var a = Dh++;
    return ((t = "_" + t + "t_" + a.toString(32) + "_"), (l.autoName = t));
  }
  function qo(t) {
    if (t == null || typeof t == "string") return t;
    var l = null,
      a = Ie;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var u = t[a[e]];
        if (u != null) {
          if (u === "none") return "none";
          l = l == null ? u : l + (" " + u);
        }
      }
    return l ?? t.default;
  }
  function ia(t, l) {
    return (
      (t = qo(t)),
      (l = qo(l)),
      l == null ? (t === "auto" ? null : t) : l === "auto" ? null : l
    );
  }
  var pn =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var l = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(l)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    zl = [],
    Ce = 0,
    gc = 0;
  function Mn() {
    for (var t = Ce, l = (gc = Ce = 0); l < t;) {
      var a = zl[l];
      zl[l++] = null;
      var e = zl[l];
      zl[l++] = null;
      var u = zl[l];
      zl[l++] = null;
      var n = zl[l];
      if (((zl[l++] = null), e !== null && u !== null)) {
        var i = e.pending;
        (i === null ? (u.next = u) : ((u.next = i.next), (i.next = u)),
          (e.pending = u));
      }
      n !== 0 && Bo(a, u, n);
    }
  }
  function Dn(t, l, a, e) {
    ((zl[Ce++] = t),
      (zl[Ce++] = l),
      (zl[Ce++] = a),
      (zl[Ce++] = e),
      (gc |= e),
      (t.lanes |= e),
      (t = t.alternate),
      t !== null && (t.lanes |= e));
  }
  function Sc(t, l, a, e) {
    return (Dn(t, l, a, e), Rn(t));
  }
  function le(t, l) {
    return (Dn(t, null, null, l), Rn(t));
  }
  function Bo(t, l, a) {
    t.lanes |= a;
    var e = t.alternate;
    e !== null && (e.lanes |= a);
    for (var u = !1, n = t.return; n !== null;)
      ((n.childLanes |= a),
        (e = n.alternate),
        e !== null && (e.childLanes |= a),
        n.tag === 22 &&
          ((t = n.stateNode), t === null || t._visibility & 1 || (u = !0)),
        (t = n),
        (n = n.return));
    return t.tag === 3
      ? ((n = t.stateNode),
        u &&
          l !== null &&
          ((u = 31 - sl(a)),
          (t = n.hiddenUpdates),
          (e = t[u]),
          e === null ? (t[u] = [l]) : e.push(l),
          (l.lane = a | 536870912)),
        n)
      : null;
  }
  function Rn(t) {
    if (50 < wu) throw ((wu = 0), (Ti = null), Error(s(185)));
    for (var l = t.return; l !== null;) ((t = l), (l = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var He = {};
  function Rh(t, l, a, e) {
    ((this.tag = t),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = l),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = e),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Pt(t, l, a, e) {
    return new Rh(t, l, a, e);
  }
  function Tc(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function ca(t, l) {
    var a = t.alternate;
    return (
      a === null
        ? ((a = Pt(t.tag, l, t.key, t.mode)),
          (a.elementType = t.elementType),
          (a.type = t.type),
          (a.stateNode = t.stateNode),
          (a.alternate = t),
          (t.alternate = a))
        : ((a.pendingProps = l),
          (a.type = t.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = t.flags & 1206910976),
      (a.childLanes = t.childLanes),
      (a.lanes = t.lanes),
      (a.child = t.child),
      (a.memoizedProps = t.memoizedProps),
      (a.memoizedState = t.memoizedState),
      (a.updateQueue = t.updateQueue),
      (l = t.dependencies),
      (a.dependencies =
        l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }),
      (a.sibling = t.sibling),
      (a.index = t.index),
      (a.ref = t.ref),
      (a.refCleanup = t.refCleanup),
      a
    );
  }
  function Yo(t, l) {
    t.flags &= 1206910978;
    var a = t.alternate;
    return (
      a === null
        ? ((t.childLanes = 0),
          (t.lanes = l),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = a.childLanes),
          (t.lanes = a.lanes),
          (t.child = a.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = a.memoizedProps),
          (t.memoizedState = a.memoizedState),
          (t.updateQueue = a.updateQueue),
          (t.type = a.type),
          (l = a.dependencies),
          (t.dependencies =
            l === null
              ? null
              : { lanes: l.lanes, firstContext: l.firstContext })),
      t
    );
  }
  function Un(t, l, a, e, u, n) {
    var i = 0;
    if (((e = t), typeof e == "function")) Tc(e) && (i = 1);
    else if (typeof e == "string")
      i = uy(t, a, Ll.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (e) {
        case Ul:
          return (
            (t = Pt(31, a, l, u)),
            (t.elementType = Ul),
            (t.lanes = n),
            t
          );
        case El:
          return ae(a.children, u, n, l);
        case il:
          ((i = 8), (u |= 24));
          break;
        case ga:
          return (
            (t = Pt(12, a, l, u | 2)),
            (t.elementType = ga),
            (t.lanes = n),
            t
          );
        case X:
          return ((t = Pt(13, a, l, u)), (t.elementType = X), (t.lanes = n), t);
        case L:
          return ((t = Pt(19, a, l, u)), (t.elementType = L), (t.lanes = n), t);
        case ta:
        case r:
          return (
            (t = u | 32),
            (t = Pt(30, a, l, t)),
            (t.elementType = r),
            (t.lanes = n),
            (t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
            t
          );
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Ht:
                i = 10;
                break t;
              case Fa:
                i = 9;
                break t;
              case R:
                i = 11;
                break t;
              case gt:
                i = 14;
                break t;
              case st:
                ((i = 16), (e = null));
                break t;
            }
          ((i = 29),
            (a = Error(s(130, t === null ? "null" : typeof t, ""))),
            (e = null));
      }
    return (
      (l = Pt(i, a, l, u)),
      (l.elementType = t),
      (l.type = e),
      (l.lanes = n),
      l
    );
  }
  function ae(t, l, a, e) {
    return ((t = Pt(7, t, e, l)), (t.lanes = a), t);
  }
  function Ec(t, l, a) {
    return ((t = Pt(6, t, null, l)), (t.lanes = a), t);
  }
  function Go(t) {
    var l = Pt(18, null, null, 0);
    return ((l.stateNode = t), l);
  }
  function bc(t, l, a) {
    return (
      (l = Pt(4, t.children !== null ? t.children : [], t.key, l)),
      (l.lanes = a),
      (l.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      l
    );
  }
  var Qo = new WeakMap();
  function Ol(t, l) {
    if (typeof t == "object" && t !== null) {
      var a = Qo.get(t);
      return a !== void 0
        ? a
        : ((l = { value: t, source: l, stack: Hs(l) }), Qo.set(t, l), l);
    }
    return { value: t, source: l, stack: Hs(l) };
  }
  var xe = [],
    je = 0,
    Cn = null,
    Nu = 0,
    Al = [],
    Nl = 0,
    Oa = null,
    Zl = 1,
    Kl = "";
  function fa(t, l) {
    ((xe[je++] = Nu), (xe[je++] = Cn), (Cn = t), (Nu = l));
  }
  function Xo(t, l, a) {
    ((Al[Nl++] = Zl), (Al[Nl++] = Kl), (Al[Nl++] = Oa), (Oa = t));
    var e = Zl;
    t = Kl;
    var u = 32 - sl(e) - 1;
    ((e &= ~(1 << u)), (a += 1));
    var n = 32 - sl(l) + u;
    if (30 < n) {
      var i = u - (u % 5);
      ((n = (e & ((1 << i) - 1)).toString(32)),
        (e >>= i),
        (u -= i),
        (Zl = (1 << (32 - sl(l) + u)) | (a << u) | e),
        (Kl = n + t));
    } else ((Zl = (1 << n) | (a << u) | e), (Kl = t));
  }
  function Hn(t) {
    t.return !== null && (fa(t, 1), Xo(t, 1, 0));
  }
  function zc(t) {
    for (; t === Cn;)
      ((Cn = xe[--je]), (xe[je] = null), (Nu = xe[--je]), (xe[je] = null));
    for (; t === Oa;)
      ((Oa = Al[--Nl]),
        (Al[Nl] = null),
        (Kl = Al[--Nl]),
        (Al[Nl] = null),
        (Zl = Al[--Nl]),
        (Al[Nl] = null));
  }
  function Lo(t, l) {
    ((Al[Nl++] = Zl),
      (Al[Nl++] = Kl),
      (Al[Nl++] = Oa),
      (Zl = l.id),
      (Kl = l.overflow),
      (Oa = t));
  }
  var jt = null,
    Et = null,
    F = !1,
    Aa = null,
    _l = !1,
    Oc = Error(s(519));
  function Na(t) {
    var l = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (_u(Ol(l, t)), Oc);
  }
  function Vo(t) {
    var l = t.stateNode,
      a = t.type,
      e = t.memoizedProps;
    switch (((l[Qt] = t), (l[kt] = e), a)) {
      case "dialog":
        (k("cancel", l), k("close", l));
        break;
      case "iframe":
      case "object":
      case "embed":
        k("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Fu.length; a++) k(Fu[a], l);
        break;
      case "source":
        k("error", l);
        break;
      case "img":
      case "image":
      case "link":
        (k("error", l), k("load", l));
        break;
      case "details":
        k("toggle", l);
        break;
      case "input":
        (k("invalid", l),
          to(
            l,
            e.value,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name,
            !0,
          ));
        break;
      case "select":
        k("invalid", l);
        break;
      case "textarea":
        (k("invalid", l), ao(l, e.value, e.defaultValue, e.children));
    }
    ((a = e.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      l.textContent === "" + a ||
      e.suppressHydrationWarning === !0 ||
      o0(l.textContent, a)
        ? (e.popover != null && (k("beforetoggle", l), k("toggle", l)),
          e.onScroll != null && k("scroll", l),
          e.onScrollEnd != null && k("scrollend", l),
          e.onClick != null && (l.onclick = Vl),
          (l = !0))
        : (l = !1),
      l || Na(t, !0));
  }
  function xn(t) {
    for (jt = t.return; jt;)
      switch (jt.tag) {
        case 5:
        case 31:
        case 13:
          _l = !1;
          return;
        case 27:
        case 3:
          _l = !0;
          return;
        default:
          jt = jt.return;
      }
  }
  function qe(t) {
    if (t !== jt) return !1;
    if (!F) return (xn(t), (F = !0), !1);
    var l = t.tag,
      a;
    if (
      ((a = l !== 3 && l !== 27) &&
        ((a = l === 5) &&
          ((a = t.type),
          (a =
            !(a !== "form" && a !== "button") || ts(t.type, t.memoizedProps))),
        (a = !a)),
      a && Et && Na(t),
      xn(t),
      l === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(s(317));
      Et = D0(t);
    } else if (l === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(s(317));
      Et = D0(t);
    } else
      l === 27
        ? ((l = Et), Xa(t.type) ? ((t = ss), (ss = null), (Et = t)) : (Et = l))
        : (Et = jt ? Ml(t.stateNode.nextSibling) : null);
    return !0;
  }
  function ee() {
    ((Et = jt = null), (F = !1));
  }
  function Ac() {
    var t = Aa;
    return (
      t !== null &&
        (al === null ? (al = t) : al.push.apply(al, t), (Aa = null)),
      t
    );
  }
  function _u(t) {
    Aa === null ? (Aa = [t]) : Aa.push(t);
  }
  var Nc = Xl(null),
    ue = null,
    sa = null;
  function _a(t, l, a) {
    (Tt(Nc, l._currentValue), (l._currentValue = a));
  }
  function oa(t) {
    ((t._currentValue = Nc.current), Gt(Nc));
  }
  function jn(t, l, a) {
    for (; t !== null;) {
      var e = t.alternate;
      if (
        ((t.childLanes & l) !== l
          ? ((t.childLanes |= l), e !== null && (e.childLanes |= l))
          : e !== null && (e.childLanes & l) !== l && (e.childLanes |= l),
        t === a)
      )
        break;
      t = t.return;
    }
  }
  function _c(t, l, a, e) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null;) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        t: for (; n !== null;) {
          var c = n;
          n = u;
          for (var f = 0; f < l.length; f++)
            if (c.context === l[f]) {
              ((n.lanes |= a),
                (c = n.alternate),
                c !== null && (c.lanes |= a),
                jn(n.return, a, t),
                e || (i = null));
              break t;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (((i = u.return), i === null)) throw Error(s(341));
        ((i.lanes |= a),
          (n = i.alternate),
          n !== null && (n.lanes |= a),
          jn(i, a, t),
          (i = null));
      } else
        u.tag === 13 &&
        u.memoizedState !== null &&
        u.memoizedState.dehydrated === null
          ? ((u.lanes |= a),
            (i = u.alternate),
            i !== null && (i.lanes |= a),
            jn(u.return, a, t),
            (i = u.child),
            (i = i !== null ? i.sibling : null))
          : (i = u.child);
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null;) {
          if (i === t) {
            i = null;
            break;
          }
          if (((u = i.sibling), u !== null)) {
            ((u.return = i.return), (i = u));
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function ne(t, l, a, e) {
    t = null;
    for (var u = l, n = !1; u !== null;) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(s(387));
        if (((i = i.memoizedProps), i !== null)) {
          var c = u.type;
          rl(u.pendingProps.value, i.value) ||
            (t !== null ? t.push(c) : (t = [c]));
        }
      } else if (u === fn.current) {
        if (((i = u.alternate), i === null)) throw Error(s(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState &&
          (t !== null ? t.push(cu) : (t = [cu]));
      }
      u = u.return;
    }
    return (t !== null && _c(l, t, a, e), (l.flags |= 262144), t !== null);
  }
  function qn(t) {
    for (t = t.firstContext; t !== null;) {
      if (!rl(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function ie(t) {
    ((ue = t),
      (sa = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function Xt(t) {
    return Zo(ue, t);
  }
  function Bn(t, l) {
    return (ue === null && ie(t), Zo(t, l));
  }
  function Zo(t, l) {
    var a = l._currentValue;
    if (((l = { context: l, memoizedValue: a, next: null }), sa === null)) {
      if (t === null) throw Error(s(308));
      ((sa = l),
        (t.dependencies = { lanes: 0, firstContext: l }),
        (t.flags |= 524288));
    } else sa = sa.next = l;
    return a;
  }
  var Uh =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              l = (this.signal = {
                aborted: !1,
                addEventListener: function (a, e) {
                  t.push(e);
                },
              });
            this.abort = function () {
              ((l.aborted = !0),
                t.forEach(function (a) {
                  return a();
                }));
            };
          },
    Ch = d.unstable_scheduleCallback,
    Hh = d.unstable_NormalPriority,
    Mt = {
      $$typeof: Ht,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function pc() {
    return { controller: new Uh(), data: new Map(), refCount: 0 };
  }
  function pu(t) {
    (t.refCount--,
      t.refCount === 0 &&
        Ch(Hh, function () {
          t.controller.abort();
        }));
  }
  function Ko(t, l) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var a = t.transitionTypes;
      for (
        a === null && (a = t.transitionTypes = []), t = 0;
        t < l.length;
        t++
      ) {
        var e = l[t];
        a.indexOf(e) === -1 && a.push(e);
      }
    }
  }
  var Mu = null;
  function xh(t) {
    var l = t.transitionTypes;
    return ((t.transitionTypes = null), l);
  }
  var Du = null,
    Mc = 0,
    ce = 0,
    Be = null;
  function jh(t, l) {
    if (Du === null) {
      var a = (Du = []);
      ((Mc = 0),
        (ce = Kf()),
        (Be = {
          status: "pending",
          value: void 0,
          then: function (e) {
            a.push(e);
          },
        }));
    }
    return (Mc++, l.then(wo, wo), l);
  }
  function wo() {
    if (--Mc === 0 && ((Mu = null), Du !== null)) {
      Be !== null && (Be.status = "fulfilled");
      var t = Du;
      ((Du = null), (ce = 0), (Be = null));
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function qh(t, l) {
    var a = [],
      e = {
        status: "pending",
        value: null,
        reason: null,
        then: function (u) {
          a.push(u);
        },
      };
    return (
      t.then(
        function () {
          ((e.status = "fulfilled"), (e.value = l));
          for (var u = 0; u < a.length; u++) (0, a[u])(l);
        },
        function (u) {
          for (e.status = "rejected", e.reason = u, u = 0; u < a.length; u++)
            (0, a[u])(void 0);
        },
      ),
      e
    );
  }
  var Jo = H.S;
  H.S = function (t, l) {
    if (
      ((Gd = cl()),
      typeof l == "object" &&
        l !== null &&
        typeof l.then == "function" &&
        jh(t, l),
      Mu !== null)
    )
      for (var a = lu; a !== null;) (Ko(a, Mu), (a = a.next));
    if (((a = t.types), a !== null)) {
      for (var e = lu; e !== null;) (Ko(e, a), (e = e.next));
      if (ce !== 0) {
        ((e = Mu), e === null && (e = Mu = []));
        for (var u = 0; u < a.length; u++) {
          var n = a[u];
          e.indexOf(n) === -1 && e.push(n);
        }
      }
    }
    Jo !== null && Jo(t, l);
  };
  var fe = Xl(null);
  function Dc() {
    var t = fe.current;
    return t !== null ? t : St.pooledCache;
  }
  function Yn(t, l) {
    l === null ? Tt(fe, fe.current) : Tt(fe, l.pool);
  }
  function Fo() {
    var t = Dc();
    return t === null ? null : { parent: Mt._currentValue, pool: t };
  }
  var Ye = Error(s(460)),
    Rc = Error(s(474)),
    Gn = Error(s(542)),
    Qn = { then: function () {} };
  function Wo(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function $o(t, l, a) {
    switch (
      ((a = t[a]),
      a === void 0 ? t.push(l) : a !== l && (l.then(Vl, Vl), (l = a)),
      l.status)
    ) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw (
          (t = l.reason),
          ko(t),
          t === void 0 && !("reason" in l) ? Error(s(600)) : t
        );
      default:
        if (typeof l.status == "string") l.then(Vl, Vl);
        else {
          if (((t = St), t !== null && 100 < t.shellSuspendCounter))
            throw Error(s(482));
          ((t = l),
            (t.status = "pending"),
            t.then(
              function (e) {
                if (l.status === "pending") {
                  var u = l;
                  ((u.status = "fulfilled"), (u.value = e));
                }
              },
              function (e) {
                if (l.status === "pending") {
                  var u = l;
                  ((u.status = "rejected"), (u.reason = e));
                }
              },
            ));
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw ((t = l.reason), ko(t), t);
        }
        throw ((oe = l), Ye);
    }
  }
  function se(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function"
        ? ((oe = a), Ye)
        : a;
    }
  }
  var oe = null;
  function Io() {
    if (oe === null) throw Error(s(459));
    var t = oe;
    return ((oe = null), t);
  }
  function ko(t) {
    if (t === Ye || t === Gn) throw Error(s(483));
  }
  var Ge = null,
    Ru = 0;
  function Xn(t) {
    var l = Ru;
    return ((Ru += 1), Ge === null && (Ge = []), $o(Ge, t, l));
  }
  function pa(t, l) {
    ((l = l.props.ref), (t.ref = l !== void 0 ? l : null));
  }
  function Ln(t, l) {
    throw l.$$typeof === it
      ? Error(s(525))
      : ((t = Object.prototype.toString.call(l)),
        Error(
          s(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(l).join(", ") + "}"
              : t,
          ),
        ));
  }
  function Po(t) {
    function l(h, o) {
      if (t) {
        var S = h.deletions;
        S === null ? ((h.deletions = [o]), (h.flags |= 16)) : S.push(o);
      }
    }
    function a(h, o) {
      if (!t) return null;
      for (; o !== null;) (l(h, o), (o = o.sibling));
      return null;
    }
    function e(h) {
      for (var o = new Map(); h !== null;)
        (h.key === null ? o.set(h.index, h) : o.set(h.key, h), (h = h.sibling));
      return o;
    }
    function u(h, o) {
      return ((h = ca(h, o)), (h.index = 0), (h.sibling = null), h);
    }
    function n(h, o, S) {
      return (
        (h.index = S),
        t
          ? ((S = h.alternate),
            S !== null
              ? ((S = S.index), S < o ? ((h.flags |= 2), o) : S)
              : ((h.flags |= 134217730), o))
          : ((h.flags |= 1048576), o)
      );
    }
    function i(h) {
      return (t && h.alternate === null && (h.flags |= 134217730), h);
    }
    function c(h, o, S, z) {
      return o === null || o.tag !== 6
        ? ((o = Ec(S, h.mode, z)), (o.return = h), o)
        : ((o = u(o, S)), (o.return = h), o);
    }
    function f(h, o, S, z) {
      var U = S.type;
      return U === El
        ? ((h = b(h, o, S.props.children, z, S.key)), pa(h, S), h)
        : o !== null &&
            (o.elementType === U ||
              (typeof U == "object" &&
                U !== null &&
                U.$$typeof === st &&
                se(U) === o.type))
          ? ((o = u(o, S.props)), pa(o, S), (o.return = h), o)
          : ((o = Un(S.type, S.key, S.props, null, h.mode, z)),
            pa(o, S),
            (o.return = h),
            o);
    }
    function v(h, o, S, z) {
      return o === null ||
        o.tag !== 4 ||
        o.stateNode.containerInfo !== S.containerInfo ||
        o.stateNode.implementation !== S.implementation
        ? ((o = bc(S, h.mode, z)), (o.return = h), o)
        : ((o = u(o, S.children || [])), (o.return = h), o);
    }
    function b(h, o, S, z, U) {
      return o === null || o.tag !== 7
        ? ((o = ae(S, h.mode, z, U)), (o.return = h), o)
        : ((o = u(o, S)), (o.return = h), o);
    }
    function O(h, o, S) {
      if (
        (typeof o == "string" && o !== "") ||
        typeof o == "number" ||
        typeof o == "bigint"
      )
        return ((o = Ec("" + o, h.mode, S)), (o.return = h), o);
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case Ql:
            return (
              (S = Un(o.type, o.key, o.props, null, h.mode, S)),
              pa(S, o),
              (S.return = h),
              S
            );
          case Tl:
            return ((o = bc(o, h.mode, S)), (o.return = h), o);
          case st:
            return ((o = se(o)), O(h, o, S));
        }
        if (ct(o) || Y(o))
          return ((o = ae(o, h.mode, S, null)), (o.return = h), o);
        if (typeof o.then == "function") return O(h, Xn(o), S);
        if (o.$$typeof === Ht) return O(h, Bn(h, o), S);
        Ln(h, o);
      }
      return null;
    }
    function m(h, o, S, z) {
      var U = o !== null ? o.key : null;
      if (
        (typeof S == "string" && S !== "") ||
        typeof S == "number" ||
        typeof S == "bigint"
      )
        return U !== null ? null : c(h, o, "" + S, z);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Ql:
            return S.key === U ? f(h, o, S, z) : null;
          case Tl:
            return S.key === U ? v(h, o, S, z) : null;
          case st:
            return ((S = se(S)), m(h, o, S, z));
        }
        if (ct(S) || Y(S)) return U !== null ? null : b(h, o, S, z, null);
        if (typeof S.then == "function") return m(h, o, Xn(S), z);
        if (S.$$typeof === Ht) return m(h, o, Bn(h, S), z);
        Ln(h, S);
      }
      return null;
    }
    function T(h, o, S, z, U) {
      if (
        (typeof z == "string" && z !== "") ||
        typeof z == "number" ||
        typeof z == "bigint"
      )
        return ((h = h.get(S) || null), c(o, h, "" + z, U));
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Ql:
            return (
              (h = h.get(z.key === null ? S : z.key) || null),
              f(o, h, z, U)
            );
          case Tl:
            return (
              (h = h.get(z.key === null ? S : z.key) || null),
              v(o, h, z, U)
            );
          case st:
            return ((z = se(z)), T(h, o, S, z, U));
        }
        if (ct(z) || Y(z)) return ((h = h.get(S) || null), b(o, h, z, U, null));
        if (typeof z.then == "function") return T(h, o, S, Xn(z), U);
        if (z.$$typeof === Ht) return T(h, o, S, Bn(o, z), U);
        Ln(o, z);
      }
      return null;
    }
    function D(h, o, S, z) {
      for (
        var U = null, tt = null, x = o, G = (o = 0), Ut = null;
        x !== null && G < S.length;
        G++
      ) {
        x.index > G ? ((Ut = x), (x = null)) : (Ut = x.sibling);
        var lt = m(h, x, S[G], z);
        if (lt === null) {
          x === null && (x = Ut);
          break;
        }
        (t && x && lt.alternate === null && l(h, x),
          (o = n(lt, o, G)),
          tt === null ? (U = lt) : (tt.sibling = lt),
          (tt = lt),
          (x = Ut));
      }
      if (G === S.length) return (a(h, x), F && fa(h, G), U);
      if (x === null) {
        for (; G < S.length; G++)
          ((x = O(h, S[G], z)),
            x !== null &&
              ((o = n(x, o, G)),
              tt === null ? (U = x) : (tt.sibling = x),
              (tt = x)));
        return (F && fa(h, G), U);
      }
      for (x = e(x); G < S.length; G++)
        ((Ut = T(x, h, G, S[G], z)),
          Ut !== null &&
            (t &&
              ((lt = Ut.alternate),
              lt !== null && x.delete(lt.key === null ? G : lt.key)),
            (o = n(Ut, o, G)),
            tt === null ? (U = Ut) : (tt.sibling = Ut),
            (tt = Ut)));
      return (
        t &&
          x.forEach(function (wa) {
            return l(h, wa);
          }),
        F && fa(h, G),
        U
      );
    }
    function C(h, o, S, z) {
      if (S == null) throw Error(s(151));
      for (
        var U = null, tt = null, x = o, G = (o = 0), Ut = null, lt = S.next();
        x !== null && !lt.done;
        G++, lt = S.next()
      ) {
        x.index > G ? ((Ut = x), (x = null)) : (Ut = x.sibling);
        var wa = m(h, x, lt.value, z);
        if (wa === null) {
          x === null && (x = Ut);
          break;
        }
        (t && x && wa.alternate === null && l(h, x),
          (o = n(wa, o, G)),
          tt === null ? (U = wa) : (tt.sibling = wa),
          (tt = wa),
          (x = Ut));
      }
      if (lt.done) return (a(h, x), F && fa(h, G), U);
      if (x === null) {
        for (; !lt.done; G++, lt = S.next())
          ((lt = O(h, lt.value, z)),
            lt !== null &&
              ((o = n(lt, o, G)),
              tt === null ? (U = lt) : (tt.sibling = lt),
              (tt = lt)));
        return (F && fa(h, G), U);
      }
      for (x = e(x); !lt.done; G++, lt = S.next())
        ((lt = T(x, h, G, lt.value, z)),
          lt !== null &&
            (t &&
              ((Ut = lt.alternate),
              Ut !== null && x.delete(Ut.key === null ? G : Ut.key)),
            (o = n(lt, o, G)),
            tt === null ? (U = lt) : (tt.sibling = lt),
            (tt = lt)));
      return (
        t &&
          x.forEach(function (yy) {
            return l(h, yy);
          }),
        F && fa(h, G),
        U
      );
    }
    function J(h, o, S, z) {
      if (
        (typeof S == "object" &&
          S !== null &&
          S.type === El &&
          S.key === null &&
          S.props.ref === void 0 &&
          (S = S.props.children),
        typeof S == "object" && S !== null)
      ) {
        switch (S.$$typeof) {
          case Ql:
            t: {
              for (var U = S.key; o !== null;) {
                if (o.key === U) {
                  if (((U = S.type), U === El)) {
                    if (o.tag === 7) {
                      (a(h, o.sibling),
                        (z = u(o, S.props.children)),
                        pa(z, S),
                        (z.return = h),
                        (h = z));
                      break t;
                    }
                  } else if (
                    o.elementType === U ||
                    (typeof U == "object" &&
                      U !== null &&
                      U.$$typeof === st &&
                      se(U) === o.type)
                  ) {
                    (a(h, o.sibling),
                      (z = u(o, S.props)),
                      pa(z, S),
                      (z.return = h),
                      (h = z));
                    break t;
                  }
                  a(h, o);
                  break;
                } else l(h, o);
                o = o.sibling;
              }
              S.type === El
                ? ((z = ae(S.props.children, h.mode, z, S.key)),
                  pa(z, S),
                  (z.return = h),
                  (h = z))
                : ((z = Un(S.type, S.key, S.props, null, h.mode, z)),
                  pa(z, S),
                  (z.return = h),
                  (h = z));
            }
            return i(h);
          case Tl:
            t: {
              for (U = S.key; o !== null;) {
                if (o.key === U)
                  if (
                    o.tag === 4 &&
                    o.stateNode.containerInfo === S.containerInfo &&
                    o.stateNode.implementation === S.implementation
                  ) {
                    (a(h, o.sibling),
                      (z = u(o, S.children || [])),
                      (z.return = h),
                      (h = z));
                    break t;
                  } else {
                    a(h, o);
                    break;
                  }
                else l(h, o);
                o = o.sibling;
              }
              ((z = bc(S, h.mode, z)), (z.return = h), (h = z));
            }
            return i(h);
          case st:
            return ((S = se(S)), J(h, o, S, z));
        }
        if (ct(S)) return D(h, o, S, z);
        if (Y(S)) {
          if (((U = Y(S)), typeof U != "function")) throw Error(s(150));
          return ((S = U.call(S)), C(h, o, S, z));
        }
        if (typeof S.then == "function") return J(h, o, Xn(S), z);
        if (S.$$typeof === Ht) return J(h, o, Bn(h, S), z);
        Ln(h, S);
      }
      return (typeof S == "string" && S !== "") ||
        typeof S == "number" ||
        typeof S == "bigint"
        ? ((S = "" + S),
          o !== null && o.tag === 6
            ? (a(h, o.sibling), (z = u(o, S)), (z.return = h), (h = z))
            : (a(h, o), (z = Ec(S, h.mode, z)), (z.return = h), (h = z)),
          i(h))
        : a(h, o);
    }
    return function (h, o, S, z) {
      try {
        Ru = 0;
        var U = J(h, o, S, z);
        return ((Ge = null), U);
      } catch (x) {
        if (x === Ye || x === Gn) throw x;
        var tt = Pt(29, x, null, h.mode);
        return ((tt.lanes = z), (tt.return = h), tt);
      }
    };
  }
  var re = Po(!0),
    tr = Po(!1),
    Ma = !1;
  function Uc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Cc(t, l) {
    ((t = t.updateQueue),
      l.updateQueue === t &&
        (l.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function Da(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ra(t, l, a) {
    var e = t.updateQueue;
    if (e === null) return null;
    if (((e = e.shared), (ft & 2) !== 0)) {
      var u = e.pending;
      return (
        u === null ? (l.next = l) : ((l.next = u.next), (u.next = l)),
        (e.pending = l),
        (l = Rn(t)),
        Bo(t, null, a),
        l
      );
    }
    return (Dn(t, e, l, a), Rn(t));
  }
  function Uu(t, l, a) {
    if (
      ((l = l.updateQueue), l !== null && ((l = l.shared), (a & 4194048) !== 0))
    ) {
      var e = l.lanes;
      ((e &= t.pendingLanes), (a |= e), (l.lanes = a), Qs(t, a));
    }
  }
  function Hc(t, l) {
    var a = t.updateQueue,
      e = t.alternate;
    if (e !== null && ((e = e.updateQueue), a === e)) {
      var u = null,
        n = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var i = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          (n === null ? (u = n = i) : (n = n.next = i), (a = a.next));
        } while (a !== null);
        n === null ? (u = n = l) : (n = n.next = l);
      } else u = n = l;
      ((a = {
        baseState: e.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: e.shared,
        callbacks: e.callbacks,
      }),
        (t.updateQueue = a));
      return;
    }
    ((t = a.lastBaseUpdate),
      t === null ? (a.firstBaseUpdate = l) : (t.next = l),
      (a.lastBaseUpdate = l));
  }
  var xc = !1;
  function Cu() {
    if (xc) {
      var t = Be;
      if (t !== null) throw t;
    }
  }
  function Hu(t, l, a, e) {
    xc = !1;
    var u = t.updateQueue;
    Ma = !1;
    var n = u.firstBaseUpdate,
      i = u.lastBaseUpdate,
      c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var f = c,
        v = f.next;
      ((f.next = null), i === null ? (n = v) : (i.next = v), (i = f));
      var b = t.alternate;
      b !== null &&
        ((b = b.updateQueue),
        (c = b.lastBaseUpdate),
        c !== i &&
          (c === null ? (b.firstBaseUpdate = v) : (c.next = v),
          (b.lastBaseUpdate = f)));
    }
    if (n !== null) {
      var O = u.baseState;
      ((i = 0), (b = v = f = null), (c = n));
      do {
        var m = c.lane & -536870913,
          T = m !== c.lane;
        if (T ? (P & m) === m : (e & m) === m) {
          (m !== 0 && m === ce && (xc = !0),
            b !== null &&
              (b = b.next =
                {
                  lane: 0,
                  tag: c.tag,
                  payload: c.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var D = t,
              C = c;
            m = l;
            var J = a;
            switch (C.tag) {
              case 1:
                if (((D = C.payload), typeof D == "function")) {
                  O = D.call(J, O, m);
                  break t;
                }
                O = D;
                break t;
              case 3:
                D.flags = (D.flags & -65537) | 128;
              case 0:
                if (
                  ((D = C.payload),
                  (m = typeof D == "function" ? D.call(J, O, m) : D),
                  m == null)
                )
                  break t;
                O = $({}, O, m);
                break t;
              case 2:
                Ma = !0;
            }
          }
          ((m = c.callback),
            m !== null &&
              ((t.flags |= 64),
              T && (t.flags |= 8192),
              (T = u.callbacks),
              T === null ? (u.callbacks = [m]) : T.push(m)));
        } else
          ((T = {
            lane: m,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null,
          }),
            b === null ? ((v = b = T), (f = O)) : (b = b.next = T),
            (i |= m));
        if (((c = c.next), c === null)) {
          if (((c = u.shared.pending), c === null)) break;
          ((T = c),
            (c = T.next),
            (T.next = null),
            (u.lastBaseUpdate = T),
            (u.shared.pending = null));
        }
      } while (!0);
      (b === null && (f = O),
        (u.baseState = f),
        (u.firstBaseUpdate = v),
        (u.lastBaseUpdate = b),
        n === null && (u.shared.lanes = 0),
        (Ba |= i),
        (t.lanes = i),
        (t.memoizedState = O));
    }
  }
  function lr(t, l) {
    if (typeof t != "function") throw Error(s(191, t));
    t.call(l);
  }
  function ar(t, l) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++) lr(a[t], l);
  }
  var Ua = Xl(null),
    Vn = Xl(0);
  function er(t, l) {
    ((t = va), Tt(Vn, t), Tt(Ua, l), (va = t | l.baseLanes));
  }
  function jc() {
    (Tt(Vn, va), Tt(Ua, Ua.current));
  }
  function qc() {
    ((va = Vn.current), Gt(Ua), Gt(Vn));
  }
  var Lt = Xl(null),
    Jt = null;
  function Ca(t) {
    var l = t.alternate;
    (Tt(Vt, Vt.current & 1),
      Tt(Lt, t),
      Jt === null &&
        (l === null || Ua.current !== null || l.memoizedState !== null) &&
        (Jt = t));
  }
  function Bc(t) {
    (Tt(Vt, Vt.current), Tt(Lt, t), Jt === null && (Jt = t));
  }
  function ur(t) {
    t.tag === 22
      ? (Tt(Vt, Vt.current), Tt(Lt, t), Jt === null && (Jt = t))
      : Ha();
  }
  function Ha() {
    (Tt(Vt, Vt.current), Tt(Lt, Lt.current));
  }
  function dl(t) {
    (Gt(Lt), Jt === t && (Jt = null), Gt(Vt));
  }
  var Vt = Xl(0);
  function xu(t, l) {
    (Tt(Lt, Lt.current), Tt(Vt, l));
  }
  function Yc(t) {
    (Gt(Vt), Gt(Lt), Jt === t && (Jt = null));
  }
  function Zn(t) {
    for (var l = t; l !== null;) {
      if (l.tag === 13) {
        var a = l.memoizedState;
        if (a !== null && ((a = a.dehydrated), a === null || cs(a) || fs(a)))
          return l;
      } else if (
        l.tag === 19 &&
        l.memoizedProps.revealOrder !== "independent"
      ) {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        ((l.child.return = l), (l = l.child));
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null;) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      ((l.sibling.return = l.return), (l = l.sibling));
    }
    return null;
  }
  var ra = 0,
    w = null,
    vt = null,
    Dt = null,
    Kn = !1,
    Qe = !1,
    de = !1,
    wn = 0,
    ju = 0,
    Xe = null,
    Bh = 0;
  function Nt() {
    throw Error(s(321));
  }
  function Gc(t, l) {
    if (l === null) return !1;
    for (var a = 0; a < l.length && a < t.length; a++)
      if (!rl(t[a], l[a])) return !1;
    return !0;
  }
  function Qc(t, l, a, e, u, n) {
    return (
      (ra = n),
      (w = l),
      (l.memoizedState = null),
      (l.updateQueue = null),
      (l.lanes = 0),
      (H.H = t === null || t.memoizedState === null ? Xr : Lr),
      (de = !1),
      (n = a(e, u)),
      (de = !1),
      Qe && (n = ir(l, a, e, u)),
      nr(t),
      n
    );
  }
  function nr(t) {
    H.H = Pn;
    var l = vt !== null && vt.next !== null;
    if (((ra = 0), (Dt = vt = w = null), (Kn = !1), (ju = 0), (Xe = null), l))
      throw Error(s(300));
    t === null ||
      Rt ||
      ((t = t.dependencies), t !== null && qn(t) && (Rt = !0));
  }
  function ir(t, l, a, e) {
    w = t;
    var u = 0;
    do {
      if ((Qe && (Xe = null), (ju = 0), (Qe = !1), 25 <= u))
        throw Error(s(301));
      if (((u += 1), (Dt = vt = null), t.updateQueue != null)) {
        var n = t.updateQueue;
        ((n.lastEffect = null),
          (n.events = null),
          (n.stores = null),
          n.memoCache != null && (n.memoCache.index = 0));
      }
      ((H.H = Kh), (n = l(a, e)));
    } while (Qe);
    return n;
  }
  function Yh() {
    var t = H.H,
      l = t.useState()[0];
    return (
      (l = typeof l.then == "function" ? qu(l) : l),
      (t = t.useState()[0]),
      (vt !== null ? vt.memoizedState : null) !== t && (w.flags |= 1024),
      l
    );
  }
  function Xc() {
    var t = wn !== 0;
    return ((wn = 0), t);
  }
  function Lc(t, l, a) {
    ((l.updateQueue = t.updateQueue), (l.flags &= -2053), (t.lanes &= ~a));
  }
  function Vc(t) {
    if (Kn) {
      for (t = t.memoizedState; t !== null;) {
        var l = t.queue;
        (l !== null && (l.pending = null), (t = t.next));
      }
      Kn = !1;
    }
    ((ra = 0), (Dt = vt = w = null), (Qe = !1), (ju = wn = 0), (Xe = null));
  }
  function Wt() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Dt === null ? (w.memoizedState = Dt = t) : (Dt = Dt.next = t), Dt);
  }
  function pt() {
    if (vt === null) {
      var t = w.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = vt.next;
    var l = Dt === null ? w.memoizedState : Dt.next;
    if (l !== null) ((Dt = l), (vt = t));
    else {
      if (t === null)
        throw w.alternate === null ? Error(s(467)) : Error(s(310));
      ((vt = t),
        (t = {
          memoizedState: vt.memoizedState,
          baseState: vt.baseState,
          baseQueue: vt.baseQueue,
          queue: vt.queue,
          next: null,
        }),
        Dt === null ? (w.memoizedState = Dt = t) : (Dt = Dt.next = t));
    }
    return Dt;
  }
  function Jn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function qu(t) {
    var l = ju;
    return (
      (ju += 1),
      Xe === null && (Xe = []),
      (t = $o(Xe, t, l)),
      (l = w),
      (Dt === null ? l.memoizedState : Dt.next) === null &&
        ((l = l.alternate),
        (H.H = l === null || l.memoizedState === null ? Xr : Lr)),
      t
    );
  }
  function Fn(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return qu(t);
      if (t.$$typeof === p) return;
      if (t.$$typeof === Ht) return Xt(t);
    }
    throw Error(s(438, String(t)));
  }
  function Zc(t) {
    var l = null,
      a = w.updateQueue;
    if ((a !== null && (l = a.memoCache), l == null)) {
      var e = w.alternate;
      e !== null &&
        ((e = e.updateQueue),
        e !== null &&
          ((e = e.memoCache),
          e != null &&
            (l = {
              data: e.data.map(function (u) {
                return u.slice();
              }),
              index: 0,
            })));
    }
    if (
      (l == null && (l = { data: [], index: 0 }),
      a === null && ((a = Jn()), (w.updateQueue = a)),
      (a.memoCache = l),
      (a = l.data[l.index]),
      a === void 0)
    )
      for (a = l.data[l.index] = Array(t), e = 0; e < t; e++) a[e] = Wa;
    return (l.index++, a);
  }
  function da(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function Wn(t) {
    var l = pt();
    return Kc(l, vt, t);
  }
  function Kc(t, l, a) {
    var e = t.queue;
    if (e === null) throw Error(s(311));
    e.lastRenderedReducer = a;
    var u = t.baseQueue,
      n = e.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        ((u.next = n.next), (n.next = i));
      }
      ((l.baseQueue = u = n), (e.pending = null));
    }
    if (((n = t.baseState), u === null)) t.memoizedState = n;
    else {
      l = u.next;
      var c = (i = null),
        f = null,
        v = l,
        b = !1;
      do {
        var O = v.lane & -536870913;
        if (O !== v.lane ? (P & O) === O : (ra & O) === O) {
          var m = v.revertLane;
          if (m === 0)
            (f !== null &&
              (f = f.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: v.action,
                  hasEagerState: v.hasEagerState,
                  eagerState: v.eagerState,
                  next: null,
                }),
              O === ce && (b = !0));
          else if ((ra & m) === m) {
            ((v = v.next), m === ce && (b = !0));
            continue;
          } else
            ((O = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null,
            }),
              f === null ? ((c = f = O), (i = n)) : (f = f.next = O),
              (w.lanes |= m),
              (Ba |= m));
          ((O = v.action),
            de && a(n, O),
            (n = v.hasEagerState ? v.eagerState : a(n, O)));
        } else
          ((m = {
            lane: O,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null,
          }),
            f === null ? ((c = f = m), (i = n)) : (f = f.next = m),
            (w.lanes |= O),
            (Ba |= O));
        v = v.next;
      } while (v !== null && v !== l);
      if (
        (f === null ? (i = n) : (f.next = c),
        !rl(n, t.memoizedState) && ((Rt = !0), b && ((a = Be), a !== null)))
      )
        throw a;
      ((t.memoizedState = n),
        (t.baseState = i),
        (t.baseQueue = f),
        (e.lastRenderedState = n));
    }
    return (u === null && (e.lanes = 0), [t.memoizedState, e.dispatch]);
  }
  function wc(t) {
    var l = pt(),
      a = l.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = t;
    var e = a.dispatch,
      u = a.pending,
      n = l.memoizedState;
    if (u !== null) {
      a.pending = null;
      var i = (u = u.next);
      do ((n = t(n, i.action)), (i = i.next));
      while (i !== u);
      (rl(n, l.memoizedState) || (Rt = !0),
        (l.memoizedState = n),
        l.baseQueue === null && (l.baseState = n),
        (a.lastRenderedState = n));
    }
    return [n, e];
  }
  function cr(t, l, a) {
    var e = w,
      u = pt(),
      n = F;
    if (n) {
      if (a === void 0) throw Error(s(407));
      a = a();
    } else a = l();
    var i = !rl((vt || u).memoizedState, a);
    if (
      (i && ((u.memoizedState = a), (Rt = !0)),
      (u = u.queue),
      Wc(or.bind(null, e, u, t), [t]),
      (t =
        u.getSnapshot !== l ||
        i ||
        (Dt !== null && (Dt.memoizedState.tag & 1) !== 0)),
      Le(t ? 9 : 8, { destroy: void 0 }, sr.bind(null, e, u, a, l), null),
      t)
    ) {
      if (((e.flags |= 2048), St === null)) throw Error(s(349));
      n || (ra & 127) !== 0 || fr(e, l, a);
    }
    return a;
  }
  function fr(t, l, a) {
    ((t.flags |= 16384),
      (t = { getSnapshot: l, value: a }),
      (l = w.updateQueue),
      l === null
        ? ((l = Jn()), (w.updateQueue = l), (l.stores = [t]))
        : ((a = l.stores), a === null ? (l.stores = [t]) : a.push(t)));
  }
  function sr(t, l, a, e) {
    ((l.value = a), (l.getSnapshot = e), rr(l) && dr(t));
  }
  function or(t, l, a) {
    return a(function () {
      rr(l) && dr(t);
    });
  }
  function rr(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var a = l();
      return !rl(t, a);
    } catch {
      return !0;
    }
  }
  function dr(t) {
    var l = le(t, 2);
    l !== null && el(l, t, 2);
  }
  function Jc(t) {
    var l = Wt();
    if (typeof t == "function") {
      var a = t;
      if (((t = a()), de)) {
        Ea(!0);
        try {
          a();
        } finally {
          Ea(!1);
        }
      }
    }
    return (
      (l.memoizedState = l.baseState = t),
      (l.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: da,
        lastRenderedState: t,
      }),
      l
    );
  }
  function mr(t, l, a, e) {
    return ((t.baseState = a), Kc(t, vt, typeof e == "function" ? e : da));
  }
  function Gh(t, l, a, e, u) {
    if (kn(t)) throw Error(s(485));
    if (((t = l.action), t !== null)) {
      var n = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (i) {
          n.listeners.push(i);
        },
      };
      (H.T !== null ? a(!0) : (n.isTransition = !1),
        e(n),
        (a = l.pending),
        a === null
          ? ((n.next = l.pending = n), hr(l, n))
          : ((n.next = a.next), (l.pending = a.next = n)));
    }
  }
  function hr(t, l) {
    var a = l.action,
      e = l.payload,
      u = t.state;
    if (l.isTransition) {
      var n = H.T,
        i = {};
      ((i.types = n !== null ? n.types : null), (H.T = i));
      try {
        var c = a(u, e),
          f = H.S;
        (f !== null && f(i, c), vr(t, l, c));
      } catch (v) {
        Fc(t, l, v);
      } finally {
        (n !== null && i.types !== null && (n.types = i.types), (H.T = n));
      }
    } else
      try {
        ((n = a(u, e)), vr(t, l, n));
      } catch (v) {
        Fc(t, l, v);
      }
  }
  function vr(t, l, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (e) {
            yr(t, l, e);
          },
          function (e) {
            return Fc(t, l, e);
          },
        )
      : yr(t, l, a);
  }
  function yr(t, l, a) {
    ((l.status = "fulfilled"),
      (l.value = a),
      gr(l),
      (t.state = a),
      (l = t.pending),
      l !== null &&
        ((a = l.next),
        a === l ? (t.pending = null) : ((a = a.next), (l.next = a), hr(t, a))));
  }
  function Fc(t, l, a) {
    var e = t.pending;
    if (((t.pending = null), e !== null)) {
      e = e.next;
      do ((l.status = "rejected"), (l.reason = a), gr(l), (l = l.next));
      while (l !== e);
    }
    t.action = null;
  }
  function gr(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function Sr(t, l) {
    return l;
  }
  function Tr(t, l) {
    if (F) {
      var a = St.formState;
      if (a !== null) {
        t: {
          var e = w;
          if (F) {
            if (Et) {
              l: {
                for (var u = Et, n = _l; u.nodeType !== 8;) {
                  if (!n) {
                    u = null;
                    break l;
                  }
                  if (((u = Ml(u.nextSibling)), u === null)) {
                    u = null;
                    break l;
                  }
                }
                ((n = u.data), (u = n === "F!" || n === "F" ? u : null));
              }
              if (u) {
                ((Et = Ml(u.nextSibling)), (e = u.data === "F!"));
                break t;
              }
            }
            Na(e);
          }
          e = !1;
        }
        e && (l = a[0]);
      }
    }
    return (
      (a = Wt()),
      (a.memoizedState = a.baseState = l),
      (e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Sr,
        lastRenderedState: l,
      }),
      (a.queue = e),
      (a = Yr.bind(null, w, e)),
      (e.dispatch = a),
      (e = Jc(!1)),
      (n = tf.bind(null, w, !1, e.queue)),
      (e = Wt()),
      (u = { state: l, dispatch: null, action: t, pending: null }),
      (e.queue = u),
      (a = Gh.bind(null, w, u, n, a)),
      (u.dispatch = a),
      (e.memoizedState = t),
      [l, a, !1]
    );
  }
  function Er(t) {
    var l = pt();
    return br(l, vt, t);
  }
  function br(t, l, a) {
    if (
      ((l = Kc(t, l, Sr)[0]),
      (t = Wn(da)[0]),
      typeof l == "object" && l !== null && typeof l.then == "function")
    )
      try {
        var e = qu(l);
      } catch (i) {
        throw i === Ye ? Gn : i;
      }
    else e = l;
    l = pt();
    var u = l.queue,
      n = u.dispatch;
    return (
      a !== l.memoizedState &&
        ((w.flags |= 2048),
        Le(9, { destroy: void 0 }, Qh.bind(null, u, a), null)),
      [e, n, t]
    );
  }
  function Qh(t, l) {
    t.action = l;
  }
  function zr(t) {
    var l = pt(),
      a = vt;
    if (a !== null) return br(l, a, t);
    (pt(), (l = l.memoizedState), (a = pt()));
    var e = a.queue.dispatch;
    return ((a.memoizedState = t), [l, e, !1]);
  }
  function Le(t, l, a, e) {
    return (
      (t = { tag: t, create: a, deps: e, inst: l, next: null }),
      (l = w.updateQueue),
      l === null && ((l = Jn()), (w.updateQueue = l)),
      (a = l.lastEffect),
      a === null
        ? (l.lastEffect = t.next = t)
        : ((e = a.next), (a.next = t), (t.next = e), (l.lastEffect = t)),
      t
    );
  }
  function Or() {
    return pt().memoizedState;
  }
  function $n(t, l, a, e) {
    var u = Wt();
    ((w.flags |= t),
      (u.memoizedState = Le(
        1 | l,
        { destroy: void 0 },
        a,
        e === void 0 ? null : e,
      )));
  }
  function In(t, l, a, e) {
    var u = pt();
    e = e === void 0 ? null : e;
    var n = u.memoizedState.inst;
    vt !== null && e !== null && Gc(e, vt.memoizedState.deps)
      ? (u.memoizedState = Le(l, n, a, e))
      : ((w.flags |= t), (u.memoizedState = Le(1 | l, n, a, e)));
  }
  function Ar(t, l) {
    $n(8390656, 8, t, l);
  }
  function Wc(t, l) {
    In(2048, 8, t, l);
  }
  function Xh(t) {
    w.flags |= 4;
    var l = w.updateQueue;
    if (l === null) ((l = Jn()), (w.updateQueue = l), (l.events = [t]));
    else {
      var a = l.events;
      a === null ? (l.events = [t]) : a.push(t);
    }
  }
  function Nr(t) {
    var l = pt().memoizedState;
    return (
      Xh({ ref: l, nextImpl: t }),
      function () {
        if ((ft & 2) !== 0) throw Error(s(440));
        return l.impl.apply(void 0, arguments);
      }
    );
  }
  function _r(t, l) {
    return In(4, 2, t, l);
  }
  function pr(t, l) {
    return In(4, 4, t, l);
  }
  function Mr(t, l) {
    if (typeof l == "function") {
      t = t();
      var a = l(t);
      return function () {
        typeof a == "function" ? a() : l(null);
      };
    }
    if (l != null)
      return (
        (t = t()),
        (l.current = t),
        function () {
          l.current = null;
        }
      );
  }
  function Dr(t, l, a) {
    ((a = a != null ? a.concat([t]) : null), In(4, 4, Mr.bind(null, l, t), a));
  }
  function $c() {}
  function Rr(t, l) {
    var a = pt();
    l = l === void 0 ? null : l;
    var e = a.memoizedState;
    return l !== null && Gc(l, e[1]) ? e[0] : ((a.memoizedState = [t, l]), t);
  }
  function Ur(t, l) {
    var a = pt();
    l = l === void 0 ? null : l;
    var e = a.memoizedState;
    if (l !== null && Gc(l, e[1])) return e[0];
    if (((e = t()), de)) {
      Ea(!0);
      try {
        t();
      } finally {
        Ea(!1);
      }
    }
    return ((a.memoizedState = [e, l]), e);
  }
  function Ic(t, l, a) {
    return a === void 0 || ((ra & 1073741824) !== 0 && (P & 261930) === 0)
      ? (t.memoizedState = l)
      : ((t.memoizedState = a), (t = Xd()), (w.lanes |= t), (Ba |= t), a);
  }
  function Cr(t, l, a, e) {
    return rl(a, l)
      ? a
      : Ua.current !== null
        ? ((t = Ic(t, a, e)), rl(t, l) || (Rt = !0), t)
        : (ra & 106) === 0 || ((ra & 1073741824) !== 0 && (P & 261930) === 0)
          ? ((Rt = !0), (t.memoizedState = a))
          : ((t = Xd()), (w.lanes |= t), (Ba |= t), l);
  }
  function Hr(t, l, a, e, u) {
    var n = Z.p;
    Z.p = n !== 0 && 8 > n ? n : 8;
    var i = H.T,
      c = {};
    ((c.types = i !== null ? i.types : null), (H.T = c), tf(t, !1, l, a));
    try {
      var f = u(),
        v = H.S;
      if (
        (v !== null && v(c, f),
        f !== null && typeof f == "object" && typeof f.then == "function")
      ) {
        var b = qh(f, e);
        Bu(t, l, b, yl(t));
      } else Bu(t, l, e, yl(t));
    } catch (O) {
      Bu(t, l, { then: function () {}, status: "rejected", reason: O }, yl());
    } finally {
      ((Z.p = n),
        i !== null && c.types !== null && (i.types = c.types),
        (H.T = i));
    }
  }
  function Lh() {}
  function kc(t, l, a, e) {
    if (t.tag !== 5) throw Error(s(476));
    var u = xr(t).queue;
    Hr(
      t,
      u,
      l,
      la,
      a === null
        ? Lh
        : function () {
            return (jr(t), a(e));
          },
    );
  }
  function xr(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: la,
      baseState: la,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: da,
        lastRenderedState: la,
      },
      next: null,
    };
    var a = {};
    return (
      (l.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: da,
          lastRenderedState: a,
        },
        next: null,
      }),
      (t.memoizedState = l),
      (t = t.alternate),
      t !== null && (t.memoizedState = l),
      l
    );
  }
  function jr(t) {
    var l = xr(t);
    (l.next === null && (l = t.alternate.memoizedState),
      Bu(t, l.next.queue, {}, yl()));
  }
  function Pc() {
    return Xt(cu);
  }
  function qr() {
    return pt().memoizedState;
  }
  function Br() {
    return pt().memoizedState;
  }
  function Vh(t) {
    for (var l = t.return; l !== null;) {
      switch (l.tag) {
        case 24:
        case 3:
          var a = yl();
          t = Da(a);
          var e = Ra(l, t, a);
          (e !== null && (el(e, l, a), Uu(e, l, a)),
            (l = { cache: pc() }),
            (t.payload = l));
          return;
      }
      l = l.return;
    }
  }
  function Zh(t, l, a) {
    var e = yl();
    ((a = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      kn(t)
        ? Gr(l, a)
        : ((a = Sc(t, l, a, e)), a !== null && (el(a, t, e), Qr(a, l, e))));
  }
  function Yr(t, l, a) {
    var e = yl();
    Bu(t, l, a, e);
  }
  function Bu(t, l, a, e) {
    var u = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (kn(t)) Gr(l, u);
    else {
      var n = t.alternate;
      if (
        t.lanes === 0 &&
        (n === null || n.lanes === 0) &&
        ((n = l.lastRenderedReducer), n !== null)
      )
        try {
          var i = l.lastRenderedState,
            c = n(i, a);
          if (((u.hasEagerState = !0), (u.eagerState = c), rl(c, i)))
            return (Dn(t, l, u, 0), St === null && Mn(), !1);
        } catch {}
      if (((a = Sc(t, l, u, e)), a !== null))
        return (el(a, t, e), Qr(a, l, e), !0);
    }
    return !1;
  }
  function tf(t, l, a, e) {
    if (
      ((e = {
        lane: 2,
        revertLane: Kf(),
        gesture: null,
        action: e,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      kn(t))
    ) {
      if (l) throw Error(s(479));
    } else ((l = Sc(t, a, e, 2)), l !== null && el(l, t, 2));
  }
  function kn(t) {
    var l = t.alternate;
    return t === w || (l !== null && l === w);
  }
  function Gr(t, l) {
    Qe = Kn = !0;
    var a = t.pending;
    (a === null ? (l.next = l) : ((l.next = a.next), (a.next = l)),
      (t.pending = l));
  }
  function Qr(t, l, a) {
    if ((a & 4194048) !== 0) {
      var e = l.lanes;
      ((e &= t.pendingLanes), (a |= e), (l.lanes = a), Qs(t, a));
    }
  }
  var Pn = {
      readContext: Xt,
      use: Fn,
      useCallback: Nt,
      useContext: Nt,
      useEffect: Nt,
      useImperativeHandle: Nt,
      useLayoutEffect: Nt,
      useInsertionEffect: Nt,
      useMemo: Nt,
      useReducer: Nt,
      useRef: Nt,
      useState: Nt,
      useDebugValue: Nt,
      useDeferredValue: Nt,
      useTransition: Nt,
      useSyncExternalStore: Nt,
      useId: Nt,
      useHostTransitionStatus: Nt,
      useFormState: Nt,
      useActionState: Nt,
      useOptimistic: Nt,
      useMemoCache: Nt,
      useCacheRefresh: Nt,
      useEffectEvent: Nt,
    },
    Xr = {
      readContext: Xt,
      use: Fn,
      useCallback: function (t, l) {
        return ((Wt().memoizedState = [t, l === void 0 ? null : l]), t);
      },
      useContext: Xt,
      useEffect: Ar,
      useImperativeHandle: function (t, l, a) {
        ((a = a != null ? a.concat([t]) : null),
          $n(4194308, 4, Mr.bind(null, l, t), a));
      },
      useLayoutEffect: function (t, l) {
        return $n(4194308, 4, t, l);
      },
      useInsertionEffect: function (t, l) {
        $n(4, 2, t, l);
      },
      useMemo: function (t, l) {
        var a = Wt();
        l = l === void 0 ? null : l;
        var e = t();
        if (de) {
          Ea(!0);
          try {
            t();
          } finally {
            Ea(!1);
          }
        }
        return ((a.memoizedState = [e, l]), e);
      },
      useReducer: function (t, l, a) {
        var e = Wt();
        if (a !== void 0) {
          var u = a(l);
          if (de) {
            Ea(!0);
            try {
              a(l);
            } finally {
              Ea(!1);
            }
          }
        } else u = l;
        return (
          (e.memoizedState = e.baseState = u),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: u,
          }),
          (e.queue = t),
          (t = t.dispatch = Zh.bind(null, w, t)),
          [e.memoizedState, t]
        );
      },
      useRef: function (t) {
        var l = Wt();
        return ((t = { current: t }), (l.memoizedState = t));
      },
      useState: function (t) {
        t = Jc(t);
        var l = t.queue,
          a = Yr.bind(null, w, l);
        return ((l.dispatch = a), [t.memoizedState, a]);
      },
      useDebugValue: $c,
      useDeferredValue: function (t, l) {
        var a = Wt();
        return Ic(a, t, l);
      },
      useTransition: function () {
        var t = Jc(!1);
        return (
          (t = Hr.bind(null, w, t.queue, !0, !1)),
          (Wt().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, l, a) {
        var e = w,
          u = Wt();
        if (F) {
          if (a === void 0) throw Error(s(407));
          a = a();
        } else {
          if (((a = l()), St === null)) throw Error(s(349));
          (P & 127) !== 0 || fr(e, l, a);
        }
        u.memoizedState = a;
        var n = { value: a, getSnapshot: l };
        return (
          (u.queue = n),
          Ar(or.bind(null, e, n, t), [t]),
          (e.flags |= 2048),
          Le(9, { destroy: void 0 }, sr.bind(null, e, n, a, l), null),
          a
        );
      },
      useId: function () {
        var t = Wt(),
          l = St.identifierPrefix;
        if (F) {
          var a = Kl,
            e = Zl;
          ((a = (e & ~(1 << (32 - sl(e) - 1))).toString(32) + a),
            (l = "_" + l + "R_" + a),
            (a = wn++),
            0 < a && (l += "H" + a.toString(32)),
            (l += "_"));
        } else ((a = Bh++), (l = "_" + l + "r_" + a.toString(32) + "_"));
        return (t.memoizedState = l);
      },
      useHostTransitionStatus: Pc,
      useFormState: Tr,
      useActionState: Tr,
      useOptimistic: function (t) {
        var l = Wt();
        l.memoizedState = l.baseState = t;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (l.queue = a),
          (l = tf.bind(null, w, !0, a)),
          (a.dispatch = l),
          [t, l]
        );
      },
      useMemoCache: Zc,
      useCacheRefresh: function () {
        return (Wt().memoizedState = Vh.bind(null, w));
      },
      useEffectEvent: function (t) {
        var l = Wt(),
          a = { impl: t };
        return (
          (l.memoizedState = a),
          function () {
            if ((ft & 2) !== 0) throw Error(s(440));
            return a.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Lr = {
      readContext: Xt,
      use: Fn,
      useCallback: Rr,
      useContext: Xt,
      useEffect: Wc,
      useImperativeHandle: Dr,
      useInsertionEffect: _r,
      useLayoutEffect: pr,
      useMemo: Ur,
      useReducer: Wn,
      useRef: Or,
      useState: function () {
        return Wn(da);
      },
      useDebugValue: $c,
      useDeferredValue: function (t, l) {
        var a = pt();
        return Cr(a, vt.memoizedState, t, l);
      },
      useTransition: function () {
        var t = Wn(da)[0],
          l = pt().memoizedState;
        return [typeof t == "boolean" ? t : qu(t), l];
      },
      useSyncExternalStore: cr,
      useId: qr,
      useHostTransitionStatus: Pc,
      useFormState: Er,
      useActionState: Er,
      useOptimistic: function (t, l) {
        var a = pt();
        return mr(a, vt, t, l);
      },
      useMemoCache: Zc,
      useCacheRefresh: Br,
      useEffectEvent: Nr,
    },
    Kh = {
      readContext: Xt,
      use: Fn,
      useCallback: Rr,
      useContext: Xt,
      useEffect: Wc,
      useImperativeHandle: Dr,
      useInsertionEffect: _r,
      useLayoutEffect: pr,
      useMemo: Ur,
      useReducer: wc,
      useRef: Or,
      useState: function () {
        return wc(da);
      },
      useDebugValue: $c,
      useDeferredValue: function (t, l) {
        var a = pt();
        return vt === null ? Ic(a, t, l) : Cr(a, vt.memoizedState, t, l);
      },
      useTransition: function () {
        var t = wc(da)[0],
          l = pt().memoizedState;
        return [typeof t == "boolean" ? t : qu(t), l];
      },
      useSyncExternalStore: cr,
      useId: qr,
      useHostTransitionStatus: Pc,
      useFormState: zr,
      useActionState: zr,
      useOptimistic: function (t, l) {
        var a = pt();
        return vt !== null
          ? mr(a, vt, t, l)
          : ((a.baseState = t), [t, a.queue.dispatch]);
      },
      useMemoCache: Zc,
      useCacheRefresh: Br,
      useEffectEvent: Nr,
    };
  function lf(t, l, a, e) {
    ((l = t.memoizedState),
      (a = a(e, l)),
      (a = a == null ? l : $({}, l, a)),
      (t.memoizedState = a),
      t.lanes === 0 && (t.updateQueue.baseState = a));
  }
  var af = {
    enqueueSetState: function (t, l, a) {
      t = t._reactInternals;
      var e = yl(),
        u = Da(e);
      ((u.payload = l),
        a != null && (u.callback = a),
        (l = Ra(t, u, e)),
        l !== null && (el(l, t, e), Uu(l, t, e)));
    },
    enqueueReplaceState: function (t, l, a) {
      t = t._reactInternals;
      var e = yl(),
        u = Da(e);
      ((u.tag = 1),
        (u.payload = l),
        a != null && (u.callback = a),
        (l = Ra(t, u, e)),
        l !== null && (el(l, t, e), Uu(l, t, e)));
    },
    enqueueForceUpdate: function (t, l) {
      t = t._reactInternals;
      var a = yl(),
        e = Da(a);
      ((e.tag = 2),
        l != null && (e.callback = l),
        (l = Ra(t, e, a)),
        l !== null && (el(l, t, a), Uu(l, t, a)));
    },
  };
  function Vr(t, l, a, e, u, n, i) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(e, n, i)
        : l.prototype && l.prototype.isPureReactComponent
          ? !Ou(a, e) || !Ou(u, n)
          : !0
    );
  }
  function Zr(t, l, a, e) {
    ((t = l.state),
      typeof l.componentWillReceiveProps == "function" &&
        l.componentWillReceiveProps(a, e),
      typeof l.UNSAFE_componentWillReceiveProps == "function" &&
        l.UNSAFE_componentWillReceiveProps(a, e),
      l.state !== t && af.enqueueReplaceState(l, l.state, null));
  }
  function me(t, l) {
    var a = l;
    if ("ref" in l) {
      a = {};
      for (var e in l) e !== "ref" && (a[e] = l[e]);
    }
    if ((t = t.defaultProps)) {
      a === l && (a = $({}, a));
      for (var u in t) a[u] === void 0 && (a[u] = t[u]);
    }
    return a;
  }
  function Kr(t) {
    pn(t);
  }
  function wr(t) {
    console.error(t);
  }
  function Jr(t) {
    pn(t);
  }
  function ti(t, l) {
    try {
      var a = t.onUncaughtError;
      a(l.value, { componentStack: l.stack });
    } catch (e) {
      setTimeout(function () {
        throw e;
      });
    }
  }
  function Fr(t, l, a) {
    try {
      var e = t.onCaughtError;
      e(a.value, {
        componentStack: a.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null,
      });
    } catch (u) {
      setTimeout(function () {
        throw u;
      });
    }
  }
  function ef(t, l, a) {
    return (
      (a = Da(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        ti(t, l);
      }),
      a
    );
  }
  function Wr(t) {
    return ((t = Da(t)), (t.tag = 3), t);
  }
  function $r(t, l, a, e) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = e.value;
      ((t.payload = function () {
        return u(n);
      }),
        (t.callback = function () {
          Fr(l, a, e);
        }));
    }
    var i = a.stateNode;
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (t.callback = function () {
        (Fr(l, a, e),
          typeof u != "function" &&
            (Ya === null ? (Ya = new Set([this])) : Ya.add(this)));
        var c = e.stack;
        this.componentDidCatch(e.value, {
          componentStack: c !== null ? c : "",
        });
      });
  }
  function wh(t, l, a, e, u) {
    if (
      ((a.flags |= 32768),
      e !== null && typeof e == "object" && typeof e.then == "function")
    ) {
      if (
        ((l = a.alternate),
        l !== null && ne(l, a, u, !0),
        (a = Lt.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return (
              Jt === null ? bi() : a.alternate === null && _t === 0 && (_t = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = u),
              e === Qn
                ? (a.flags |= 16384)
                : ((l = a.updateQueue),
                  l === null ? (a.updateQueue = new Set([e])) : l.add(e),
                  Lf(t, e, u)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              e === Qn
                ? (a.flags |= 16384)
                : ((l = a.updateQueue),
                  l === null
                    ? ((l = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([e]),
                      }),
                      (a.updateQueue = l))
                    : ((a = l.retryQueue),
                      a === null ? (l.retryQueue = new Set([e])) : a.add(e)),
                  Lf(t, e, u)),
              !1
            );
        }
        throw Error(s(435, a.tag));
      }
      return (Lf(t, e, u), bi(), !1);
    }
    if (F)
      return (
        (l = Lt.current),
        l !== null
          ? ((l.flags & 65536) === 0 && (l.flags |= 256),
            (l.flags |= 65536),
            (l.lanes = u),
            e !== Oc && ((t = Error(s(422), { cause: e })), _u(Ol(t, a))))
          : (e !== Oc && ((l = Error(s(423), { cause: e })), _u(Ol(l, a))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (u &= -u),
            (t.lanes |= u),
            (e = Ol(e, a)),
            (u = ef(t.stateNode, e, u)),
            Hc(t, u),
            _t !== 4 && (_t = 2)),
        !1
      );
    var n = Error(s(520), { cause: e });
    if (
      ((n = Ol(n, a)),
      Ku === null ? (Ku = [n]) : Ku.push(n),
      _t !== 4 && (_t = 2),
      l === null)
    )
      return !0;
    ((e = Ol(e, a)), (a = l));
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (t = u & -u),
            (a.lanes |= t),
            (t = ef(a.stateNode, e, t)),
            Hc(a, t),
            !1
          );
        case 1:
          if (
            ((l = a.type),
            (n = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof l.getDerivedStateFromError == "function" ||
                (n !== null &&
                  typeof n.componentDidCatch == "function" &&
                  (Ya === null || !Ya.has(n)))))
          )
            return (
              (a.flags |= 65536),
              (u &= -u),
              (a.lanes |= u),
              (u = Wr(u)),
              $r(u, t, a, e),
              Hc(a, u),
              !1
            );
          break;
        case 22:
          if (a.memoizedState !== null) return ((a.flags |= 65536), !1);
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var uf = Error(s(461)),
    Rt = !1;
  function Ct(t, l, a, e) {
    l.child = t === null ? tr(l, null, a, e) : re(l, t.child, a, e);
  }
  function Ir(t, l, a, e, u) {
    a = a.render;
    var n = l.ref;
    if ("ref" in e) {
      var i = {};
      for (var c in e) c !== "ref" && (i[c] = e[c]);
    } else i = e;
    return (
      ie(l),
      (e = Qc(t, l, a, i, n, u)),
      (c = Xc()),
      t !== null && !Rt
        ? (Lc(t, l, u), ma(t, l, u))
        : (F && c && Hn(l), (l.flags |= 1), Ct(t, l, e, u), l.child)
    );
  }
  function kr(t, l, a, e, u) {
    if (t === null) {
      var n = a.type;
      return typeof n == "function" &&
        !Tc(n) &&
        n.defaultProps === void 0 &&
        a.compare === null
        ? ((l.tag = 15), (l.type = n), Pr(t, l, n, e, u))
        : ((t = Un(a.type, null, e, l, l.mode, u)),
          (t.ref = l.ref),
          (t.return = l),
          (l.child = t));
    }
    if (((n = t.child), !mf(t, u))) {
      var i = n.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : Ou), a(i, e) && t.ref === l.ref)
      )
        return ma(t, l, u);
    }
    return (
      (l.flags |= 1),
      (t = ca(n, e)),
      (t.ref = l.ref),
      (t.return = l),
      (l.child = t)
    );
  }
  function Pr(t, l, a, e, u) {
    if (t !== null) {
      var n = t.memoizedProps;
      if (Ou(n, e) && t.ref === l.ref)
        if (((Rt = !1), (l.pendingProps = e = n), mf(t, u)))
          (t.flags & 131072) !== 0 && (Rt = !0);
        else return ((l.lanes = t.lanes), ma(t, l, u));
    }
    return nf(t, l, a, e, u);
  }
  function td(t, l, a, e) {
    var u = e.children,
      n = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        l.stateNode === null &&
        (l.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      e.mode === "hidden")
    ) {
      if ((l.flags & 128) !== 0) {
        if (((n = n !== null ? n.baseLanes | a : a), t !== null)) {
          for (e = l.child = t.child, u = 0; e !== null;)
            ((u = u | e.lanes | e.childLanes), (e = e.sibling));
          e = u & ~n;
        } else ((e = 0), (l.child = null));
        return ld(t, l, n, a, e);
      }
      if ((a & 536870912) !== 0)
        ((l.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && Yn(l, n !== null ? n.cachePool : null),
          n !== null ? er(l, n) : jc(),
          ur(l));
      else
        return (
          (e = l.lanes = 536870912),
          ld(t, l, n !== null ? n.baseLanes | a : a, a, e)
        );
    } else
      n !== null
        ? (Yn(l, n.cachePool), er(l, n), Ha(), (l.memoizedState = null))
        : (t !== null && Yn(l, null), jc(), Ha());
    return (Ct(t, l, u, a), l.child);
  }
  function Yu(t, l) {
    return (
      (t !== null && t.tag === 22) ||
        l.stateNode !== null ||
        (l.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      l.sibling
    );
  }
  function ld(t, l, a, e, u) {
    var n = Dc();
    return (
      (n = n === null ? null : { parent: Mt._currentValue, pool: n }),
      (l.memoizedState = { baseLanes: a, cachePool: n }),
      t !== null && Yn(l, null),
      jc(),
      ur(l),
      t !== null && ne(t, l, e, !0),
      (l.childLanes = u),
      null
    );
  }
  function li(t, l) {
    return (
      (l = ai({ mode: l.mode, children: l.children }, t.mode)),
      (l.ref = t.ref),
      (t.child = l),
      (l.return = t),
      l
    );
  }
  function ad(t, l, a) {
    return (
      re(l, t.child, null, a),
      (t = li(l, l.pendingProps)),
      (t.flags |= 2),
      dl(l),
      (l.memoizedState = null),
      t
    );
  }
  function Jh(t, l, a) {
    var e = l.pendingProps,
      u = (l.flags & 128) !== 0;
    if (((l.flags &= -129), t === null)) {
      if (F) {
        if (e.mode === "hidden")
          return (
            (t = li(l, e)),
            (l.lanes = 536870912),
            (t.memoizedState = { baseLanes: 0, cachePool: null }),
            Yu(null, t)
          );
        if (
          (Bc(l),
          (t = Et)
            ? ((t = M0(t, _l)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((l.memoizedState = {
                  dehydrated: t,
                  treeContext: Oa !== null ? { id: Zl, overflow: Kl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = Go(t)),
                (a.return = l),
                (l.child = a),
                (jt = l),
                (Et = null)))
            : (t = null),
          t === null)
        )
          throw Na(l);
        return ((l.lanes = 536870912), null);
      }
      return li(l, e);
    }
    var n = t.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if ((Bc(l), u))
        if (l.flags & 256) ((l.flags &= -257), (l = ad(t, l, a)));
        else if (l.memoizedState !== null)
          ((l.child = t.child), (l.flags |= 128), (l = null));
        else throw Error(s(558));
      else if (
        (Rt || ne(t, l, a, !1), (u = (a & t.childLanes) !== 0), Rt || u)
      ) {
        if (Ua.current === null) {
          if (
            ((e = St),
            e !== null && ((i = Xs(e, a)), i !== 0 && i !== n.retryLane))
          )
            throw ((n.retryLane = i), le(t, i), el(e, t, i), uf);
          bi();
        }
        l = ad(t, l, a);
      } else
        ((t = n.treeContext),
          (Et = Ml(i.nextSibling)),
          (jt = l),
          (F = !0),
          (Aa = null),
          (_l = !1),
          t !== null && Lo(l, t),
          (l = li(l, e)),
          (l.flags |= 134221824));
      return l;
    }
    return (
      (t = ca(t.child, { mode: e.mode, children: e.children })),
      (t.ref = l.ref),
      (l.child = t),
      (t.return = l),
      t
    );
  }
  function Ve(t, l) {
    var a = l.ref;
    if (a === null) t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(s(284));
      (t === null || t.ref !== a) && (l.flags |= 4194816);
    }
  }
  function nf(t, l, a, e, u) {
    return (
      ie(l),
      (a = Qc(t, l, a, e, void 0, u)),
      (e = Xc()),
      t !== null && !Rt
        ? (Lc(t, l, u), ma(t, l, u))
        : (F && e && Hn(l), (l.flags |= 1), Ct(t, l, a, u), l.child)
    );
  }
  function ed(t, l, a, e, u, n) {
    return (
      ie(l),
      (l.updateQueue = null),
      (a = ir(l, e, a, u)),
      nr(t),
      (e = Xc()),
      t !== null && !Rt
        ? (Lc(t, l, n), ma(t, l, n))
        : (F && e && Hn(l), (l.flags |= 1), Ct(t, l, a, n), l.child)
    );
  }
  function ud(t, l, a, e, u) {
    if ((ie(l), l.stateNode === null)) {
      var n = He,
        i = a.contextType;
      (typeof i == "object" && i !== null && (n = Xt(i)),
        (n = new a(e, n)),
        (l.memoizedState =
          n.state !== null && n.state !== void 0 ? n.state : null),
        (n.updater = af),
        (l.stateNode = n),
        (n._reactInternals = l),
        (n = l.stateNode),
        (n.props = e),
        (n.state = l.memoizedState),
        (n.refs = {}),
        Uc(l),
        (i = a.contextType),
        (n.context = typeof i == "object" && i !== null ? Xt(i) : He),
        (n.state = l.memoizedState),
        (i = a.getDerivedStateFromProps),
        typeof i == "function" && (lf(l, a, i, e), (n.state = l.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function" ||
          (typeof n.UNSAFE_componentWillMount != "function" &&
            typeof n.componentWillMount != "function") ||
          ((i = n.state),
          typeof n.componentWillMount == "function" && n.componentWillMount(),
          typeof n.UNSAFE_componentWillMount == "function" &&
            n.UNSAFE_componentWillMount(),
          i !== n.state && af.enqueueReplaceState(n, n.state, null),
          Hu(l, e, n, u),
          Cu(),
          (n.state = l.memoizedState)),
        typeof n.componentDidMount == "function" && (l.flags |= 4194308),
        (e = !0));
    } else if (t === null) {
      n = l.stateNode;
      var c = l.memoizedProps,
        f = me(a, c);
      n.props = f;
      var v = n.context,
        b = a.contextType;
      ((i = He), typeof b == "object" && b !== null && (i = Xt(b)));
      var O = a.getDerivedStateFromProps;
      ((b =
        typeof O == "function" ||
        typeof n.getSnapshotBeforeUpdate == "function"),
        (c = l.pendingProps !== c),
        b ||
          (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
            typeof n.componentWillReceiveProps != "function") ||
          ((c || v !== i) && Zr(l, n, e, i)),
        (Ma = !1));
      var m = l.memoizedState;
      ((n.state = m),
        Hu(l, e, n, u),
        Cu(),
        (v = l.memoizedState),
        c || m !== v || Ma
          ? (typeof O == "function" && (lf(l, a, O, e), (v = l.memoizedState)),
            (f = Ma || Vr(l, a, f, e, m, v, i))
              ? (b ||
                  (typeof n.UNSAFE_componentWillMount != "function" &&
                    typeof n.componentWillMount != "function") ||
                  (typeof n.componentWillMount == "function" &&
                    n.componentWillMount(),
                  typeof n.UNSAFE_componentWillMount == "function" &&
                    n.UNSAFE_componentWillMount()),
                typeof n.componentDidMount == "function" &&
                  (l.flags |= 4194308))
              : (typeof n.componentDidMount == "function" &&
                  (l.flags |= 4194308),
                (l.memoizedProps = e),
                (l.memoizedState = v)),
            (n.props = e),
            (n.state = v),
            (n.context = i),
            (e = f))
          : (typeof n.componentDidMount == "function" && (l.flags |= 4194308),
            (e = !1)));
    } else {
      ((n = l.stateNode),
        Cc(t, l),
        (i = l.memoizedProps),
        (b = me(a, i)),
        (n.props = b),
        (O = l.pendingProps),
        (m = n.context),
        (v = a.contextType),
        (f = He),
        typeof v == "object" && v !== null && (f = Xt(v)),
        (c = a.getDerivedStateFromProps),
        (v =
          typeof c == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function") ||
          (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
            typeof n.componentWillReceiveProps != "function") ||
          ((i !== O || m !== f) && Zr(l, n, e, f)),
        (Ma = !1),
        (m = l.memoizedState),
        (n.state = m),
        Hu(l, e, n, u),
        Cu());
      var T = l.memoizedState;
      i !== O ||
      m !== T ||
      Ma ||
      (t !== null && t.dependencies !== null && qn(t.dependencies))
        ? (typeof c == "function" && (lf(l, a, c, e), (T = l.memoizedState)),
          (b =
            Ma ||
            Vr(l, a, b, e, m, T, f) ||
            (t !== null && t.dependencies !== null && qn(t.dependencies)))
            ? (v ||
                (typeof n.UNSAFE_componentWillUpdate != "function" &&
                  typeof n.componentWillUpdate != "function") ||
                (typeof n.componentWillUpdate == "function" &&
                  n.componentWillUpdate(e, T, f),
                typeof n.UNSAFE_componentWillUpdate == "function" &&
                  n.UNSAFE_componentWillUpdate(e, T, f)),
              typeof n.componentDidUpdate == "function" && (l.flags |= 4),
              typeof n.getSnapshotBeforeUpdate == "function" &&
                (l.flags |= 1024))
            : (typeof n.componentDidUpdate != "function" ||
                (i === t.memoizedProps && m === t.memoizedState) ||
                (l.flags |= 4),
              typeof n.getSnapshotBeforeUpdate != "function" ||
                (i === t.memoizedProps && m === t.memoizedState) ||
                (l.flags |= 1024),
              (l.memoizedProps = e),
              (l.memoizedState = T)),
          (n.props = e),
          (n.state = T),
          (n.context = f),
          (e = b))
        : (typeof n.componentDidUpdate != "function" ||
            (i === t.memoizedProps && m === t.memoizedState) ||
            (l.flags |= 4),
          typeof n.getSnapshotBeforeUpdate != "function" ||
            (i === t.memoizedProps && m === t.memoizedState) ||
            (l.flags |= 1024),
          (e = !1));
    }
    return (
      (n = e),
      Ve(t, l),
      (e = (l.flags & 128) !== 0),
      n || e
        ? ((n = l.stateNode),
          (a =
            e && typeof a.getDerivedStateFromError != "function"
              ? null
              : n.render()),
          (l.flags |= 1),
          t !== null && e
            ? ((l.child = re(l, t.child, null, u)),
              (l.child = re(l, null, a, u)))
            : Ct(t, l, a, u),
          (l.memoizedState = n.state),
          (t = l.child))
        : (t = ma(t, l, u)),
      t
    );
  }
  function nd(t, l, a, e) {
    return (ee(), (l.flags |= 256), Ct(t, l, a, e), l.child);
  }
  var cf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function ff(t) {
    return { baseLanes: t, cachePool: Fo() };
  }
  function sf(t, l, a) {
    return ((t = t !== null ? t.childLanes & ~a : 0), l && (t |= vl), t);
  }
  function id(t, l, a) {
    var e = l.pendingProps,
      u = !1,
      n = (l.flags & 128) !== 0,
      i;
    if (
      ((i = n) ||
        (i =
          t !== null && t.memoizedState === null ? !1 : (Vt.current & 2) !== 0),
      i && ((u = !0), (l.flags &= -129)),
      (i = (l.flags & 32) !== 0),
      (l.flags &= -33),
      t === null)
    ) {
      if (F) {
        if (
          (u ? Ca(l) : Ha(),
          (t = Et)
            ? ((t = M0(t, _l)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((l.memoizedState = {
                  dehydrated: t,
                  treeContext: Oa !== null ? { id: Zl, overflow: Kl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = Go(t)),
                (a.return = l),
                (l.child = a),
                (jt = l),
                (Et = null)))
            : (t = null),
          t === null)
        )
          throw Na(l);
        return (fs(t) ? (l.lanes = 32) : (l.lanes = 536870912), null);
      }
      return (
        (n = e.children),
        (e = e.fallback),
        u
          ? (Ha(),
            (u = l.mode),
            (n = ai({ mode: "hidden", children: n }, u)),
            (e = ae(e, u, a, null)),
            (n.return = l),
            (e.return = l),
            (n.sibling = e),
            (l.child = n),
            (e = l.child),
            (e.memoizedState = ff(a)),
            (e.childLanes = sf(t, i, a)),
            (l.memoizedState = cf),
            Yu(null, e))
          : (Ca(l), of(l, n))
      );
    }
    var c = t.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null) return Fh(t, l, n, i, e, f, c, a);
    }
    return u
      ? (Ha(),
        (u = e.fallback),
        (n = l.mode),
        (c = t.child),
        (f = c.sibling),
        (e = ca(c, { mode: "hidden", children: e.children })),
        (e.subtreeFlags = c.subtreeFlags & 1206910976),
        f !== null ? (u = ca(f, u)) : ((u = ae(u, n, a, null)), (u.flags |= 2)),
        (u.return = l),
        (e.return = l),
        (e.sibling = u),
        (l.child = e),
        Yu(null, e),
        (e = l.child),
        (u = t.child.memoizedState),
        u === null
          ? (u = ff(a))
          : ((n = u.cachePool),
            n !== null
              ? ((c = Mt._currentValue),
                (n = n.parent !== c ? { parent: c, pool: c } : n))
              : (n = Fo()),
            (u = { baseLanes: u.baseLanes | a, cachePool: n })),
        (e.memoizedState = u),
        (e.childLanes = sf(t, i, a)),
        (l.memoizedState = cf),
        Yu(t.child, e))
      : (Ca(l),
        (a = t.child),
        (t = a.sibling),
        (a = ca(a, { mode: "visible", children: e.children })),
        (a.return = l),
        (a.sibling = null),
        t !== null &&
          ((i = l.deletions),
          i === null ? ((l.deletions = [t]), (l.flags |= 16)) : i.push(t)),
        (l.child = a),
        (l.memoizedState = null),
        a);
  }
  function of(t, l) {
    return (
      (l = ai({ mode: "visible", children: l }, t.mode)),
      (l.return = t),
      (t.child = l)
    );
  }
  function ai(t, l) {
    return ((t = Pt(22, t, null, l)), (t.lanes = 0), t);
  }
  function ei(t, l, a) {
    return (
      re(l, t.child, null, a),
      (t = of(l, l.pendingProps.children)),
      (t.flags |= 2),
      (l.memoizedState = null),
      t
    );
  }
  function Fh(t, l, a, e, u, n, i, c) {
    if (a)
      return l.flags & 256
        ? (Ca(l), (l.flags &= -257), ei(t, l, c))
        : l.memoizedState !== null
          ? (Ha(), (l.child = t.child), (l.flags |= 128), null)
          : (Ha(),
            (n = u.fallback),
            (i = l.mode),
            (u = ai({ mode: "visible", children: u.children }, i)),
            (n = ae(n, i, c, null)),
            (n.flags |= 2),
            (u.return = l),
            (n.return = l),
            (u.sibling = n),
            (l.child = u),
            re(l, t.child, null, c),
            (u = l.child),
            (u.memoizedState = ff(c)),
            (u.childLanes = sf(t, e, c)),
            (l.memoizedState = cf),
            Yu(null, u));
    if ((Ca(l), fs(n))) {
      if (((e = n.nextSibling && n.nextSibling.dataset), e)) var f = e.dgst;
      return (
        (e = f),
        e !== "" &&
          ((u = Error(s(419))),
          (u.stack = ""),
          (u.digest = e),
          _u({ value: u, source: null, stack: null })),
        ei(t, l, c)
      );
    }
    if ((Rt || ne(t, l, c, !1), (e = (c & t.childLanes) !== 0), Rt || e)) {
      if (Ua.current !== null) return ei(t, l, c);
      if (
        ((e = St), e !== null && ((u = Xs(e, c)), u !== 0 && u !== i.retryLane))
      )
        throw ((i.retryLane = u), le(t, u), el(e, t, u), uf);
      return (cs(n) || bi(), ei(t, l, c));
    }
    return cs(n)
      ? ((l.flags |= 192), (l.child = t.child), null)
      : ((t = i.treeContext),
        (Et = Ml(n.nextSibling)),
        (jt = l),
        (F = !0),
        (Aa = null),
        (_l = !1),
        t !== null && Lo(l, t),
        (l = of(l, u.children)),
        (l.flags |= 134221824),
        l);
  }
  function cd(t, l, a) {
    t.lanes |= l;
    var e = t.alternate;
    (e !== null && (e.lanes |= l), jn(t.return, l, a));
  }
  function fd(t) {
    for (var l = null; t !== null;) {
      var a = t.alternate;
      (a !== null && Zn(a) === null && (l = t), (t = t.sibling));
    }
    return l;
  }
  function ui(t, l, a, e, u, n) {
    var i = t.memoizedState;
    i === null
      ? (t.memoizedState = {
          isBackwards: l,
          rendering: null,
          renderingStartTime: 0,
          last: e,
          tail: a,
          tailMode: u,
          treeForkCount: n,
        })
      : ((i.isBackwards = l),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = e),
        (i.tail = a),
        (i.tailMode = u),
        (i.treeForkCount = n));
  }
  function rf(t) {
    var l = t.child;
    for (t.child = null; l !== null;) {
      var a = l.sibling;
      ((l.sibling = t.child), (t.child = l), (l = a));
    }
  }
  function df(t, l, a) {
    var e = l.pendingProps,
      u = e.revealOrder,
      n = e.tail;
    e = e.children;
    var i = Vt.current;
    if (l.flags & 128) return (xu(l, i), null);
    var c = (i & 2) !== 0;
    if (
      (c ? ((i = (i & 1) | 2), (l.flags |= 128)) : (i &= 1),
      xu(l, i),
      u === "backwards" && t !== null
        ? (rf(t), Ct(t, l, e, a), rf(t))
        : Ct(t, l, e, a),
      (e = F ? Nu : 0),
      !c && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = l.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && cd(t, a, l);
        else if (t.tag === 19) cd(t, a, l);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === l) break t;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    switch (u) {
      case "backwards":
        ((a = fd(l.child)),
          a === null
            ? ((u = l.child), (l.child = null))
            : ((u = a.sibling), (a.sibling = null), rf(l)),
          ui(l, !0, u, null, n, e));
        break;
      case "unstable_legacy-backwards":
        for (a = null, u = l.child, l.child = null; u !== null;) {
          if (((t = u.alternate), t !== null && Zn(t) === null)) {
            l.child = u;
            break;
          }
          ((t = u.sibling), (u.sibling = a), (a = u), (u = t));
        }
        ui(l, !0, a, null, n, e);
        break;
      case "together":
        ui(l, !1, null, null, void 0, e);
        break;
      case "independent":
        l.memoizedState = null;
        break;
      default:
        ((a = fd(l.child)),
          a === null
            ? ((u = l.child), (l.child = null))
            : ((u = a.sibling), (a.sibling = null)),
          ui(l, !1, u, a, n, e));
    }
    return l.child;
  }
  function sd(t, l, a) {
    var e = l.pendingProps;
    return (_a(l, l.type, e.value), Ct(t, l, e.children, a), l.child);
  }
  function ma(t, l, a) {
    if (
      (t !== null && (l.dependencies = t.dependencies),
      (Ba |= l.lanes),
      (a & l.childLanes) === 0)
    )
      if (t !== null) {
        if ((ne(t, l, a, !1), (a & l.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && l.child !== t.child) throw Error(s(153));
    if (l.child !== null) {
      for (
        t = l.child, a = ca(t, t.pendingProps), l.child = a, a.return = l;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (a = a.sibling = ca(t, t.pendingProps)),
          (a.return = l));
      a.sibling = null;
    }
    return l.child;
  }
  function mf(t, l) {
    return (t.lanes & l) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && qn(t)));
  }
  function Wh(t, l, a) {
    switch (l.tag) {
      case 3:
        (sn(l, l.stateNode.containerInfo),
          _a(l, Mt, t.memoizedState.cache),
          ee());
        break;
      case 27:
      case 5:
        Gi(l);
        break;
      case 4:
        sn(l, l.stateNode.containerInfo);
        break;
      case 10:
        _a(l, l.type, l.memoizedProps.value);
        break;
      case 31:
        if (l.memoizedState !== null) return ((l.flags |= 128), Bc(l), null);
        break;
      case 13:
        var e = l.memoizedState;
        if (e !== null) {
          if (e.dehydrated !== null) return (Ca(l), (l.flags |= 128), null);
          e = ne(t, l, a, !1);
          var u = l.child.childLanes;
          return e || (a & u) !== 0
            ? id(t, l, a)
            : (Ca(l), (t = ma(t, l, a)), t !== null ? t.sibling : null);
        }
        Ca(l);
        break;
      case 19:
        if (l.flags & 128) return df(t, l, a);
        if (
          ((u = (t.flags & 128) !== 0),
          (e = (a & l.childLanes) !== 0),
          e || (ne(t, l, a, !1), (e = (a & l.childLanes) !== 0)),
          u)
        ) {
          if (e) return df(t, l, a);
          l.flags |= 128;
        }
        if (
          ((u = l.memoizedState),
          u !== null &&
            ((u.rendering = null), (u.tail = null), (u.lastEffect = null)),
          xu(l, Vt.current),
          e)
        )
          break;
        return null;
      case 22:
        return ((l.lanes = 0), td(t, l, a, l.pendingProps));
      case 24:
        _a(l, Mt, t.memoizedState.cache);
    }
    return ma(t, l, a);
  }
  function od(t, l, a) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps) Rt = !0;
      else {
        if (!mf(t, a) && (l.flags & 128) === 0) return ((Rt = !1), Wh(t, l, a));
        Rt = (t.flags & 131072) !== 0;
      }
    else ((Rt = !1), F && (l.flags & 1048576) !== 0 && Xo(l, Nu, l.index));
    switch (((l.lanes = 0), l.tag)) {
      case 16:
        t: {
          var e = l.pendingProps;
          if (((t = se(l.elementType)), (l.type = t), typeof t == "function"))
            Tc(t)
              ? ((e = me(t, e)), (l.tag = 1), (l = ud(null, l, t, e, a)))
              : ((l.tag = 0), (l = nf(null, l, t, e, a)));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === R) {
                ((l.tag = 11), (l = Ir(null, l, t, e, a)));
                break t;
              } else if (u === gt) {
                ((l.tag = 14), (l = kr(null, l, t, e, a)));
                break t;
              } else if (u === Ht) {
                ((l.tag = 10), (l.type = t), (l = sd(null, l, a)));
                break t;
              }
            }
            throw ((l = et(t) || t), Error(s(306, l, "")));
          }
        }
        return l;
      case 0:
        return nf(t, l, l.type, l.pendingProps, a);
      case 1:
        return ((e = l.type), (u = me(e, l.pendingProps)), ud(t, l, e, u, a));
      case 3:
        t: {
          if ((sn(l, l.stateNode.containerInfo), t === null))
            throw Error(s(387));
          e = l.pendingProps;
          var n = l.memoizedState;
          ((u = n.element), Cc(t, l), Hu(l, e, null, a));
          var i = l.memoizedState;
          if (
            ((e = i.cache),
            _a(l, Mt, e),
            e !== n.cache && _c(l, [Mt], a, !0),
            Cu(),
            (e = i.element),
            n.isDehydrated)
          )
            if (
              ((n = { element: e, isDehydrated: !1, cache: i.cache }),
              (l.updateQueue.baseState = n),
              (l.memoizedState = n),
              l.flags & 256)
            ) {
              l = nd(t, l, e, a);
              break t;
            } else if (e !== u) {
              ((u = Ol(Error(s(424)), l)), _u(u), (l = nd(t, l, e, a)));
              break t;
            } else
              for (
                t = l.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  Et = Ml(t.firstChild),
                  jt = l,
                  F = !0,
                  Aa = null,
                  _l = !0,
                  a = tr(l, null, e, a),
                  l.child = a;
                a;
              )
                ((a.flags = (a.flags & -3) | 134221824), (a = a.sibling));
          else {
            if ((ee(), e === u)) {
              l = ma(t, l, a);
              break t;
            }
            Ct(t, l, e, a);
          }
          l = l.child;
        }
        return l;
      case 26:
        return (
          Ve(t, l),
          t === null
            ? (a = j0(l.type, null, l.pendingProps, null))
              ? (l.memoizedState = a)
              : F || (l.stateNode = h0(l.type, l.pendingProps, Sa.current, l))
            : (l.memoizedState = j0(
                l.type,
                t.memoizedProps,
                l.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Gi(l),
          t === null &&
            F &&
            ((e = l.stateNode = U0(l.type, l.pendingProps, Sa.current)),
            (jt = l),
            (_l = !0),
            (u = Et),
            Xa(l.type) ? ((ss = u), (Et = Ml(e.firstChild))) : (Et = u)),
          Ct(t, l, l.pendingProps.children, a),
          Ve(t, l),
          t === null && (l.flags |= 4194304),
          l.child
        );
      case 5:
        return (
          t === null &&
            F &&
            ((u = e = Et) &&
              ((e = Vv(e, l.type, l.pendingProps, _l)),
              e !== null
                ? ((l.stateNode = e),
                  (jt = l),
                  (Et = Ml(e.firstChild)),
                  (_l = !1),
                  (u = !0))
                : (u = !1)),
            u || Na(l)),
          Gi(l),
          (u = l.type),
          (n = l.pendingProps),
          (i = t !== null ? t.memoizedProps : null),
          (e = n.children),
          ts(u, n) ? (e = null) : i !== null && ts(u, i) && (l.flags |= 32),
          l.memoizedState !== null &&
            ((u = Qc(t, l, Yh, null, null, a)), (cu._currentValue = u)),
          Ve(t, l),
          Ct(t, l, e, a),
          l.child
        );
      case 6:
        return (
          t === null &&
            F &&
            ((t = a = Et) &&
              ((a = Zv(a, l.pendingProps, _l)),
              a !== null
                ? ((l.stateNode = a), (jt = l), (Et = null), (t = !0))
                : (t = !1)),
            t || Na(l)),
          null
        );
      case 13:
        return id(t, l, a);
      case 4:
        return (
          sn(l, l.stateNode.containerInfo),
          (e = l.pendingProps),
          t === null ? (l.child = re(l, null, e, a)) : Ct(t, l, e, a),
          l.child
        );
      case 11:
        return Ir(t, l, l.type, l.pendingProps, a);
      case 7:
        return ((e = l.pendingProps), Ve(t, l), Ct(t, l, e, a), l.child);
      case 8:
        return (Ct(t, l, l.pendingProps.children, a), l.child);
      case 12:
        return (Ct(t, l, l.pendingProps.children, a), l.child);
      case 10:
        return sd(t, l, a);
      case 9:
        return (
          (u = l.type._context),
          (e = l.pendingProps.children),
          ie(l),
          (u = Xt(u)),
          (e = e(u)),
          (l.flags |= 1),
          Ct(t, l, e, a),
          l.child
        );
      case 14:
        return kr(t, l, l.type, l.pendingProps, a);
      case 15:
        return Pr(t, l, l.type, l.pendingProps, a);
      case 19:
        return df(t, l, a);
      case 31:
        return Jh(t, l, a);
      case 22:
        return td(t, l, a, l.pendingProps);
      case 24:
        return (
          ie(l),
          (e = Xt(Mt)),
          t === null
            ? ((u = Dc()),
              u === null &&
                ((u = St),
                (n = pc()),
                (u.pooledCache = n),
                n.refCount++,
                n !== null && (u.pooledCacheLanes |= a),
                (u = n)),
              (l.memoizedState = { parent: e, cache: u }),
              Uc(l),
              _a(l, Mt, u))
            : ((t.lanes & a) !== 0 && (Cc(t, l), Hu(l, null, null, a), Cu()),
              (u = t.memoizedState),
              (n = l.memoizedState),
              u.parent !== e
                ? ((u = { parent: e, cache: e }),
                  (l.memoizedState = u),
                  l.lanes === 0 &&
                    (l.memoizedState = l.updateQueue.baseState = u),
                  _a(l, Mt, e))
                : ((e = n.cache),
                  _a(l, Mt, e),
                  e !== u.cache && _c(l, [Mt], a, !0))),
          Ct(t, l, l.pendingProps.children, a),
          l.child
        );
      case 30:
        return (
          l.stateNode === null &&
            (l.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null,
            }),
          (e = l.pendingProps),
          e.name != null && e.name !== "auto"
            ? (l.flags |= t === null ? 18882560 : 18874368)
            : F && Hn(l),
          t !== null && t.memoizedProps.name !== e.name
            ? (l.flags |= 4194816)
            : Ve(t, l),
          Ct(t, l, e.children, a),
          l.child
        );
      case 29:
        throw l.pendingProps;
    }
    throw Error(s(156, l.tag));
  }
  function ha(t) {
    t.flags |= 4;
  }
  function hf(t, l, a, e, u) {
    var n;
    if (
      ((n = (t.mode & 32) !== 0) &&
        (n =
          a === null
            ? G0(l, e)
            : G0(l, e) && (e.src !== a.src || e.srcSet !== a.srcSet)),
      n)
    ) {
      if (((t.flags |= 16777216), (u & 335544128) === u))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Kd()) t.flags |= 8192;
        else throw ((oe = Qn), Rc);
    } else t.flags &= -16777217;
  }
  function rd(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !Q0(l)))
      if (Kd()) t.flags |= 8192;
      else throw ((oe = Qn), Rc);
  }
  function ni(t, l) {
    (l !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((l = t.tag !== 22 ? Ys() : 536870912), (t.lanes |= l), (Fe |= l)));
  }
  function Gu(t, l) {
    if (!F)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = t.tail, e = null; a !== null;)
            (a.alternate !== null && (e = a), (a = a.sibling));
          e === null
            ? l || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (e.sibling = null);
          break;
        default:
          for (l = t.tail, a = null; l !== null;)
            (l.alternate !== null && (a = l), (l = l.sibling));
          a === null ? (t.tail = null) : (a.sibling = null);
      }
  }
  function bt(t) {
    var l = t.alternate !== null && t.alternate.child === t.child,
      a = 0,
      e = 0;
    if (l)
      for (var u = t.child; u !== null;)
        ((a |= u.lanes | u.childLanes),
          (e |= u.subtreeFlags & 1206910976),
          (e |= u.flags & 1206910976),
          (u.return = t),
          (u = u.sibling));
    else
      for (u = t.child; u !== null;)
        ((a |= u.lanes | u.childLanes),
          (e |= u.subtreeFlags),
          (e |= u.flags),
          (u.return = t),
          (u = u.sibling));
    return ((t.subtreeFlags |= e), (t.childLanes = a), l);
  }
  function $h(t, l, a) {
    var e = l.pendingProps;
    switch ((zc(l), l.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (bt(l), null);
      case 1:
        return (bt(l), null);
      case 3:
        return (
          (a = l.stateNode),
          (e = null),
          t !== null && (e = t.memoizedState.cache),
          l.memoizedState.cache !== e && (l.flags |= 2048),
          oa(Mt),
          Ee(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (t === null || t.child === null) &&
            (qe(l)
              ? ha(l)
              : t === null ||
                (t.memoizedState.isDehydrated && (l.flags & 256) === 0) ||
                ((l.flags |= 1024), Ac())),
          bt(l),
          null
        );
      case 26:
        var u = l.type,
          n = l.memoizedState;
        return (
          t === null
            ? (ha(l),
              n !== null ? (bt(l), rd(l, n)) : (bt(l), hf(l, u, null, e, a)))
            : n
              ? n !== t.memoizedState
                ? (ha(l), bt(l), rd(l, n))
                : (bt(l), (l.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== e && ha(l),
                bt(l),
                hf(l, u, t, e, a)),
          null
        );
      case 27:
        if (
          (on(l),
          (a = Sa.current),
          (u = l.type),
          t !== null && l.stateNode != null)
        )
          t.memoizedProps !== e && ha(l);
        else {
          if (!e) {
            if (l.stateNode === null) throw Error(s(166));
            return (bt(l), (l.subtreeFlags &= -33554433), null);
          }
          ((t = Ll.current),
            qe(l) ? Vo(l) : ((t = U0(u, e, a)), (l.stateNode = t), ha(l)));
        }
        return (bt(l), (l.subtreeFlags &= -33554433), null);
      case 5:
        if ((on(l), (u = l.type), t !== null && l.stateNode != null))
          t.memoizedProps !== e && ha(l);
        else {
          if (!e) {
            if (l.stateNode === null) throw Error(s(166));
            return (bt(l), (l.subtreeFlags &= -33554433), null);
          }
          if (((n = Ll.current), qe(l))) Vo(l);
          else {
            var i = $u(Sa.current);
            switch (n) {
              case 1:
                n = i.createElementNS("http://www.w3.org/2000/svg", u);
                break;
              case 2:
                n = i.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS("http://www.w3.org/2000/svg", u);
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u,
                    );
                    break;
                  case "script":
                    ((n = i.createElement("div")),
                      (n.innerHTML = "<script><\/script>"),
                      (n = n.removeChild(n.firstChild)));
                    break;
                  case "select":
                    ((n =
                      typeof e.is == "string"
                        ? i.createElement("select", { is: e.is })
                        : i.createElement("select")),
                      e.multiple
                        ? (n.multiple = !0)
                        : e.size && (n.size = e.size));
                    break;
                  default:
                    n =
                      typeof e.is == "string"
                        ? i.createElement(u, { is: e.is })
                        : i.createElement(u);
                }
            }
            ((n[Qt] = l), (n[kt] = e));
            t: for (i = l.child; i !== null;) {
              if (i.tag === 5 || i.tag === 6) n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                ((i.child.return = i), (i = i.child));
                continue;
              }
              if (i === l) break t;
              for (; i.sibling === null;) {
                if (i.return === null || i.return === l) break t;
                i = i.return;
              }
              ((i.sibling.return = i.return), (i = i.sibling));
            }
            l.stateNode = n;
            t: switch ((Kt(n, u, e), u)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!e.autoFocus;
                break t;
              case "img":
                e = !0;
                break t;
              default:
                e = !1;
            }
            e && ha(l);
          }
        }
        return (
          bt(l),
          (l.subtreeFlags &= -33554433),
          hf(l, l.type, t === null ? null : t.memoizedProps, l.pendingProps, a),
          null
        );
      case 6:
        if (t && l.stateNode != null) t.memoizedProps !== e && ha(l);
        else {
          if (typeof e != "string" && l.stateNode === null) throw Error(s(166));
          if (((t = Sa.current), qe(l))) {
            if (
              ((t = l.stateNode),
              (a = l.memoizedProps),
              (e = null),
              (u = jt),
              u !== null)
            )
              switch (u.tag) {
                case 27:
                case 5:
                  e = u.memoizedProps;
              }
            ((t[Qt] = l),
              (t = !!(
                t.nodeValue === a ||
                (e !== null && e.suppressHydrationWarning === !0) ||
                o0(t.nodeValue, a)
              )),
              t || Na(l, !0));
          } else
            ((t = $u(t).createTextNode(e)), (t[Qt] = l), (l.stateNode = t));
        }
        return (bt(l), null);
      case 31:
        if (((a = l.memoizedState), t === null || t.memoizedState !== null)) {
          if (((e = qe(l)), a !== null)) {
            if (t === null) {
              if (!e) throw Error(s(318));
              if (
                ((t = l.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(s(557));
              t[Qt] = l;
            } else
              (ee(),
                (l.flags & 128) === 0 && (l.memoizedState = null),
                (l.flags |= 4));
            (bt(l), (t = !1));
          } else
            ((a = Ac()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = a),
              (t = !0));
          if (!t) return l.flags & 256 ? (dl(l), l) : (dl(l), null);
          if ((l.flags & 128) !== 0) throw Error(s(558));
        }
        return (bt(l), null);
      case 13:
        if (
          ((e = l.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((u = qe(l)), e !== null && e.dehydrated !== null)) {
            if (t === null) {
              if (!u) throw Error(s(318));
              if (
                ((u = l.memoizedState),
                (u = u !== null ? u.dehydrated : null),
                !u)
              )
                throw Error(s(317));
              u[Qt] = l;
            } else
              (ee(),
                (l.flags & 128) === 0 && (l.memoizedState = null),
                (l.flags |= 4));
            (bt(l), (u = !1));
          } else
            ((u = Ac()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = u),
              (u = !0));
          if (!u) return l.flags & 256 ? (dl(l), l) : (dl(l), null);
        }
        return (
          dl(l),
          (l.flags & 128) !== 0
            ? ((l.lanes = a), l)
            : ((a = e !== null),
              (t = t !== null && t.memoizedState !== null),
              a &&
                ((e = l.child),
                (u = null),
                e.alternate !== null &&
                  e.alternate.memoizedState !== null &&
                  e.alternate.memoizedState.cachePool !== null &&
                  (u = e.alternate.memoizedState.cachePool.pool),
                (n = null),
                e.memoizedState !== null &&
                  e.memoizedState.cachePool !== null &&
                  (n = e.memoizedState.cachePool.pool),
                n !== u && (e.flags |= 2048)),
              a !== t && a && (l.child.flags |= 8192),
              ni(l, l.updateQueue),
              bt(l),
              null)
        );
      case 4:
        return (
          Ee(),
          t === null && Wf(l.stateNode.containerInfo),
          (l.flags |= 67108864),
          bt(l),
          null
        );
      case 10:
        return (oa(l.type), bt(l), null);
      case 19:
        if ((Yc(l), (e = l.memoizedState), e === null)) return (bt(l), null);
        if (((u = (l.flags & 128) !== 0), (n = e.rendering), n === null))
          if (u) Gu(e, !1);
          else {
            if (_t !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = l.child; t !== null;) {
                if (((n = Zn(t)), n !== null)) {
                  for (
                    l.flags |= 128,
                      Gu(e, !1),
                      t = n.updateQueue,
                      l.updateQueue = t,
                      ni(l, t),
                      l.subtreeFlags = 0,
                      t = a,
                      a = l.child;
                    a !== null;
                  )
                    (Yo(a, t), (a = a.sibling));
                  return (
                    xu(l, (Vt.current & 1) | 2),
                    F && fa(l, e.treeForkCount),
                    l.child
                  );
                }
                t = t.sibling;
              }
            e.tail !== null &&
              cl() > gi &&
              ((l.flags |= 128), (u = !0), Gu(e, !1), (l.lanes = 4194304));
          }
        else {
          if (!u)
            if (((t = Zn(n)), t !== null)) {
              if (
                ((l.flags |= 128),
                (u = !0),
                (t = t.updateQueue),
                (l.updateQueue = t),
                ni(l, t),
                Gu(e, !0),
                e.tail === null &&
                  e.tailMode !== "collapsed" &&
                  e.tailMode !== "visible" &&
                  !n.alternate &&
                  !F)
              )
                return (bt(l), null);
            } else
              2 * cl() - e.renderingStartTime > gi &&
                a !== 536870912 &&
                ((l.flags |= 128), (u = !0), Gu(e, !1), (l.lanes = 4194304));
          e.isBackwards
            ? ((n.sibling = l.child), (l.child = n))
            : ((t = e.last),
              t !== null ? (t.sibling = n) : (l.child = n),
              (e.last = n));
        }
        if (e.tail !== null) {
          t = e.tail;
          t: {
            for (a = t; a !== null;) {
              if (a.alternate !== null) {
                a = !1;
                break t;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return (
            (e.rendering = t),
            (e.tail = t.sibling),
            (e.renderingStartTime = cl()),
            (t.sibling = null),
            (n = Vt.current),
            (n = u ? (n & 1) | 2 : n & 1),
            e.tailMode === "visible" || e.tailMode === "collapsed" || !a || F
              ? xu(l, n)
              : ((a = n), Tt(Lt, l), Tt(Vt, a), Jt === null && (Jt = l)),
            F && fa(l, e.treeForkCount),
            t
          );
        }
        return (bt(l), null);
      case 22:
      case 23:
        return (
          dl(l),
          qc(),
          (e = l.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== e && (l.flags |= 8192)
            : e && (l.flags |= 8192),
          e
            ? (a & 536870912) !== 0 &&
              (l.flags & 128) === 0 &&
              (bt(l), l.subtreeFlags & 6 && (l.flags |= 8192))
            : bt(l),
          (a = l.updateQueue),
          a !== null && ni(l, a.retryQueue),
          (a = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          (e = null),
          l.memoizedState !== null &&
            l.memoizedState.cachePool !== null &&
            (e = l.memoizedState.cachePool.pool),
          e !== a && (l.flags |= 2048),
          t !== null && Gt(fe),
          null
        );
      case 24:
        return (
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          l.memoizedState.cache !== a && (l.flags |= 2048),
          oa(Mt),
          bt(l),
          null
        );
      case 25:
        return null;
      case 30:
        return ((l.flags |= 33554432), bt(l), null);
    }
    throw Error(s(156, l.tag));
  }
  function Ih(t, l) {
    switch ((zc(l), l.tag)) {
      case 1:
        return (
          (t = l.flags),
          t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
        );
      case 3:
        return (
          oa(Mt),
          Ee(),
          (t = l.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((l.flags = (t & -65537) | 128), l)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (on(l), null);
      case 31:
        if (l.memoizedState !== null) {
          if ((dl(l), l.alternate === null)) throw Error(s(340));
          ee();
        }
        return (
          (t = l.flags),
          t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
        );
      case 13:
        if (
          (dl(l), (t = l.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (l.alternate === null) throw Error(s(340));
          ee();
        }
        return (
          (t = l.flags),
          t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
        );
      case 19:
        return (
          Yc(l),
          (t = l.flags),
          t & 65536
            ? ((l.flags = (t & -65537) | 128),
              (t = l.memoizedState),
              t !== null && ((t.rendering = null), (t.tail = null)),
              (l.flags |= 4),
              l)
            : null
        );
      case 4:
        return (Ee(), null);
      case 10:
        return (oa(l.type), null);
      case 22:
      case 23:
        return (
          dl(l),
          qc(),
          t !== null && Gt(fe),
          (t = l.flags),
          t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
        );
      case 24:
        return (oa(Mt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function dd(t, l) {
    switch ((zc(l), l.tag)) {
      case 3:
        (oa(Mt), Ee());
        break;
      case 26:
      case 27:
      case 5:
        on(l);
        break;
      case 4:
        Ee();
        break;
      case 31:
        l.memoizedState !== null && dl(l);
        break;
      case 13:
        dl(l);
        break;
      case 19:
        Yc(l);
        break;
      case 10:
        oa(l.type);
        break;
      case 22:
      case 23:
        (dl(l), qc(), t !== null && Gt(fe));
        break;
      case 24:
        oa(Mt);
    }
  }
  function Qu(t, l) {
    try {
      var a = l.updateQueue,
        e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var u = e.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            e = void 0;
            var n = a.create,
              i = a.inst;
            ((e = n()), (i.destroy = e));
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (c) {
      mt(l, l.return, c);
    }
  }
  function xa(t, l, a) {
    try {
      var e = l.updateQueue,
        u = e !== null ? e.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        e = n;
        do {
          if ((e.tag & t) === t) {
            var i = e.inst,
              c = i.destroy;
            if (c !== void 0) {
              ((i.destroy = void 0), (u = l));
              var f = a,
                v = c;
              try {
                v();
              } catch (b) {
                mt(u, f, b);
              }
            }
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (b) {
      mt(l, l.return, b);
    }
  }
  function md(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var a = t.stateNode;
      try {
        ar(l, a);
      } catch (e) {
        mt(t, t.return, e);
      }
    }
  }
  function hd(t, l, a) {
    ((a.props = me(t.type, t.memoizedProps)), (a.state = t.memoizedState));
    try {
      a.componentWillUnmount();
    } catch (e) {
      mt(t, l, e);
    }
  }
  function wl(t, l) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var e = t.stateNode;
            break;
          case 30:
            var u = t.stateNode,
              n = na(t.memoizedProps, u);
            ((u.ref === null || u.ref.name !== n) && (u.ref = b0(n)),
              (e = u.ref));
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new gl(t);
              (y(t.child, !1, Xv, i, void 0, void 0), (t.stateNode = i));
            }
            e = t.stateNode;
            break;
          default:
            e = t.stateNode;
        }
        typeof a == "function" ? (t.refCleanup = a(e)) : (a.current = e);
      }
    } catch (c) {
      mt(t, l, c);
    }
  }
  function Zt(t, l) {
    var a = t.ref,
      e = t.refCleanup;
    if (a !== null)
      if (typeof e == "function")
        try {
          e();
        } catch (u) {
          mt(t, l, u);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          mt(t, l, u);
        }
      else a.current = null;
  }
  function ii(t, l) {
    if (
      (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
      t.alternate === null &&
      l !== null
    )
      for (var a = 0; a < l.length; a++) p0(t.stateNode, l[a]);
  }
  function vd(t) {
    for (
      var l = t.return;
      l !== null && (yf(l) && p0(t.stateNode, l.stateNode), !vf(l));
    )
      l = l.return;
  }
  function Xu(t) {
    for (
      var l = t.return;
      l !== null && (yf(l) && Lv(t.stateNode, l.stateNode), !vf(l));
    )
      l = l.return;
  }
  function vf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function yf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function gf(t) {
    var l = t.type,
      a = t.memoizedProps,
      e = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && e.focus();
          break t;
        case "img":
          a.src ? (e.src = a.src) : a.srcSet && (e.srcset = a.srcSet);
      }
    } catch (u) {
      mt(t, t.return, u);
    }
  }
  function Sf(t, l, a) {
    try {
      var e = t.stateNode;
      (Ov(e, t.type, a, l), (e[kt] = l));
    } catch (u) {
      mt(t, t.return, u);
    }
  }
  function yd(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Xa(t.type)) ||
      t.tag === 4
    );
  }
  function Tf(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || yd(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && Xa(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Ef(t, l, a, e) {
    var u = t.tag;
    if (u === 5 || u === 6)
      ((u = t.stateNode),
        l
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
            ).insertBefore(u, l)
          : ((l =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
            l.appendChild(u),
            (a = a._reactRootContainer),
            a != null || l.onclick !== null || (l.onclick = Vl)),
        ii(t, e),
        (ut = !0));
    else if (
      u !== 4 &&
      (u === 27 &&
        (ii(t, e), (e = null), Xa(t.type) && ((a = t.stateNode), (l = null))),
      (t = t.child),
      t !== null)
    )
      for (Ef(t, l, a, e), t = t.sibling; t !== null;)
        (Ef(t, l, a, e), (t = t.sibling));
  }
  function ci(t, l, a, e) {
    var u = t.tag;
    if (u === 5 || u === 6)
      ((u = t.stateNode),
        l ? a.insertBefore(u, l) : a.appendChild(u),
        ii(t, e),
        (ut = !0));
    else if (
      u !== 4 &&
      (u === 27 && (ii(t, e), (e = null), Xa(t.type) && (a = t.stateNode)),
      (t = t.child),
      t !== null)
    )
      for (ci(t, l, a, e), t = t.sibling; t !== null;)
        (ci(t, l, a, e), (t = t.sibling));
  }
  function gd(t) {
    var l = t.stateNode,
      a = t.memoizedProps;
    try {
      for (var e = t.type, u = l.attributes; u.length;)
        l.removeAttributeNode(u[0]);
      (Kt(l, e, a), (l[Qt] = t), (l[kt] = a));
    } catch (n) {
      mt(t, t.return, n);
    }
  }
  var fi = !1,
    ml = null;
  function Sd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (fi = !0);
  }
  var Jl = null;
  function Td() {
    var t = Jl;
    return ((Jl = null), t);
  }
  var tl = 0;
  function Ze(t, l, a, e, u) {
    return ((tl = 0), Ed(t.child, l, a, e, u));
  }
  function Ed(t, l, a, e, u) {
    for (var n = !1; t !== null;) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (e !== null) {
          var c = es(i);
          (e.push(c), c.view && (n = !0));
        } else n || (es(i).view && (n = !0));
        ((fi = !0), T0(i, tl === 0 ? l : l + "_" + tl, a), tl++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && u) || (Ed(t.child, l, a, e, u) && (n = !0)));
      t = t.sibling;
    }
    return n;
  }
  function Fl(t, l) {
    for (; t !== null;)
      (t.tag === 5
        ? E0(t.stateNode, t.memoizedProps)
        : (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && l) || Fl(t.child, l)),
        (t = t.sibling));
  }
  function si(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (
          (t.tag !== 22 || t.memoizedState === null) &&
          (si(t),
          t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
        ) {
          var l = t.memoizedProps;
          if (l.name == null || l.name === "auto") throw Error(s(544));
          var a = l.name;
          ((l = ia(l.default, l.share)),
            l !== "none" && (Ze(t, a, l, null, !1) || Fl(t.child, !1)));
        }
        t = t.sibling;
      }
  }
  function bf(t, l) {
    if (t.tag === 30) {
      var a = t.stateNode,
        e = t.memoizedProps,
        u = na(e, a),
        n = ia(e.default, a.paired ? e.share : e.enter);
      n !== "none"
        ? Ze(t, u, n, null, !1)
          ? (si(t), a.paired || l || ke(t, e.onEnter))
          : Fl(t.child, !1)
        : si(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (bf(t, l), (t = t.sibling));
    else si(t);
  }
  function zf(t) {
    if (ml !== null && ml.size !== 0) {
      var l = ml;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var a = t.memoizedProps,
                e = a.name;
              if (e != null && e !== "auto") {
                var u = l.get(e);
                if (u !== void 0) {
                  var n = ia(a.default, a.share);
                  if (
                    (n !== "none" &&
                      (Ze(t, e, n, null, !1)
                        ? ((n = t.stateNode),
                          (u.paired = n),
                          (n.paired = u),
                          ke(t, a.onShare))
                        : Fl(t.child, !1)),
                    l.delete(e),
                    l.size === 0)
                  )
                    break;
                }
              }
            }
            zf(t);
          }
          t = t.sibling;
        }
    }
  }
  function Of(t) {
    if (t.tag === 30) {
      var l = t.memoizedProps,
        a = na(l, t.stateNode),
        e = ml !== null ? ml.get(a) : void 0,
        u = ia(l.default, e !== void 0 ? l.share : l.exit);
      (u !== "none" &&
        (Ze(t, a, u, null, !1)
          ? e !== void 0
            ? ((u = t.stateNode),
              (e.paired = u),
              (u.paired = e),
              ml.delete(a),
              ke(t, l.onShare))
            : ke(t, l.onExit)
          : Fl(t.child, !1)),
        ml !== null && zf(t));
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (Of(t), (t = t.sibling));
    else ml !== null && zf(t);
  }
  function bd(t) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var l = t.memoizedProps,
          a = na(l, t.stateNode);
        ((l = ia(l.default, l.update)),
          (t.flags &= -5),
          l !== "none" && Ze(t, a, l, (t.memoizedState = []), !1));
      } else (t.subtreeFlags & 33554432) !== 0 && bd(t);
      t = t.sibling;
    }
  }
  function Af(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var l = t.stateNode;
            l.paired !== null && ((l.paired = null), Fl(t.child, !1));
          }
          Af(t);
        }
        t = t.sibling;
      }
  }
  function oi(t) {
    if (t.tag === 30) ((t.stateNode.paired = null), Fl(t.child, !1), Af(t));
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (oi(t), (t = t.sibling));
    else Af(t);
  }
  function zd(t) {
    for (t = t.child; t !== null;)
      (t.tag === 30
        ? Fl(t.child, !1)
        : (t.subtreeFlags & 33554432) !== 0 && zd(t),
        (t = t.sibling));
  }
  function Nf(t, l, a, e, u, n, i) {
    for (var c = !1; l !== null;) {
      if (l.tag === 5) {
        var f = l.stateNode;
        if (n !== null && tl < n.length) {
          var v = n[tl],
            b = es(f);
          (v.view || b.view) && (c = !0);
          var O;
          if ((O = (t.flags & 4) === 0))
            if (b.clip) O = !0;
            else {
              O = v.rect;
              var m = b.rect;
              O =
                O.y !== m.y ||
                O.x !== m.x ||
                O.height !== m.height ||
                O.width !== m.width;
            }
          (O && (t.flags |= 4),
            b.abs
              ? (b = !v.abs)
              : ((v = v.rect),
                (b = b.rect),
                (b = v.height !== b.height || v.width !== b.width)),
            b && (t.flags |= 32));
        } else t.flags |= 32;
        ((t.flags & 4) !== 0 && T0(f, tl === 0 ? a : a + "_" + tl, u),
          (c && (t.flags & 4) !== 0) ||
            (Jl === null && (Jl = []),
            Jl.push(f, tl === 0 ? e : e + "_" + tl, l.memoizedProps)),
          tl++);
      } else
        (l.tag !== 22 || l.memoizedState === null) &&
          (l.tag === 30 && i
            ? (t.flags |= l.flags & 32)
            : Nf(t, l.child, a, e, u, n, i) && (c = !0));
      l = l.sibling;
    }
    return c;
  }
  function Od(t, l) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var a = t.memoizedProps,
          e = t.stateNode,
          u = na(a, e),
          n = ia(a.default, a.update),
          i;
        ((i = t.memoizedState), (t.memoizedState = null), (e = t));
        var c = t.child;
        ((tl = 0),
          (u = Nf(e, c, u, u, n, i, !1)),
          (t.flags & 4) !== 0 && u && ke(t, a.onUpdate));
      } else (t.subtreeFlags & 33554432) !== 0 && Od(t);
      t = t.sibling;
    }
  }
  var qt = !1,
    ot = !1,
    Wl = !1,
    _f = !1,
    Ad = typeof WeakSet == "function" ? WeakSet : Set,
    Bt = null,
    $l = !1,
    Lu = !1,
    ri = !1,
    pf = !1;
  function kh(t, l, a) {
    if (((t = t.containerInfo), (kf = fu), (t = Mo(t)), dc(t))) {
      if ("selectionStart" in t)
        var e = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          e = ((e = t.ownerDocument) && e.defaultView) || window;
          var u = e.getSelection && e.getSelection();
          if (u && u.rangeCount !== 0) {
            e = u.anchorNode;
            var n = u.anchorOffset,
              i = u.focusNode;
            u = u.focusOffset;
            try {
              (e.nodeType, i.nodeType);
            } catch {
              e = null;
              break t;
            }
            var c = 0,
              f = -1,
              v = -1,
              b = 0,
              O = 0,
              m = t,
              T = null;
            l: for (;;) {
              for (
                var D;
                m !== e || (n !== 0 && m.nodeType !== 3) || (f = c + n),
                  m !== i || (u !== 0 && m.nodeType !== 3) || (v = c + u),
                  m.nodeType === 3 && (c += m.nodeValue.length),
                  (D = m.firstChild) !== null;
              )
                ((T = m), (m = D));
              for (;;) {
                if (m === t) break l;
                if (
                  (T === e && ++b === n && (f = c),
                  T === i && ++O === u && (v = c),
                  (D = m.nextSibling) !== null)
                )
                  break;
                ((m = T), (T = m.parentNode));
              }
              m = D;
            }
            e = f === -1 || v === -1 ? null : { start: f, end: v };
          } else e = null;
        }
      e = e || { start: 0, end: 0 };
    } else e = null;
    for (
      Pf = { focusedElem: t, selectionRange: e },
        fu = !1,
        a = (a & 335544064) === a,
        Bt = l,
        l = a ? 9270 : 1024;
      Bt !== null;
    ) {
      if (((t = Bt), a && ((e = t.deletions), e !== null)))
        for (n = 0; n < e.length; n++) a && Of(e[n]);
      if (t.alternate === null && (t.flags & 2) !== 0) (a && Sd(t), di(a));
      else {
        if (t.tag === 22) {
          if (((e = t.alternate), t.memoizedState !== null)) {
            (e !== null && e.memoizedState === null && a && Of(e), di(a));
            continue;
          } else if (e !== null && e.memoizedState !== null) {
            (a && Sd(t), di(a));
            continue;
          }
        }
        ((e = t.child),
          (t.subtreeFlags & l) !== 0 && e !== null
            ? ((e.return = t), (Bt = e))
            : (a && bd(t), di(a)));
      }
    }
    ml = null;
  }
  function di(t) {
    for (; Bt !== null;) {
      var l = Bt,
        a = t,
        e = l.alternate,
        u = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && e !== null) {
            ((a = void 0), (u = e.memoizedProps), (e = e.memoizedState));
            var n = l.stateNode;
            try {
              var i = me(l.type, u);
              ((a = n.getSnapshotBeforeUpdate(i, e)),
                (n.__reactInternalSnapshotBeforeUpdate = a));
            } catch (c) {
              mt(l, l.return, c);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (((e = l.stateNode.containerInfo), (a = e.nodeType), a === 9))
              is(e);
            else if (a === 1)
              switch (e.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  is(e);
                  break;
                default:
                  e.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          a &&
            e !== null &&
            ((a = na(e.memoizedProps, e.stateNode)),
            (u = l.memoizedProps),
            (u = ia(u.default, u.update)),
            u !== "none" && Ze(e, a, u, (e.memoizedState = []), !0));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(s(163));
      }
      if (((e = l.sibling), e !== null)) {
        ((e.return = l.return), (Bt = e));
        break;
      }
      Bt = l.return;
    }
  }
  function Nd(t, l, a) {
    var e = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        (Il(t, a), e & 4 && Qu(5, a));
        break;
      case 1:
        if ((Il(t, a), e & 4))
          if (((t = a.stateNode), l === null))
            try {
              t.componentDidMount();
            } catch (i) {
              mt(a, a.return, i);
            }
          else {
            var u = me(a.type, l.memoizedProps);
            l = l.memoizedState;
            try {
              t.componentDidUpdate(u, l, t.__reactInternalSnapshotBeforeUpdate);
            } catch (i) {
              mt(a, a.return, i);
            }
          }
        (e & 64 && md(a), e & 512 && wl(a, a.return));
        break;
      case 3:
        if ((Il(t, a), e & 64 && ((t = a.updateQueue), t !== null))) {
          if (((l = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                l = a.child.stateNode;
                break;
              case 1:
                l = a.child.stateNode;
            }
          try {
            ar(t, l);
          } catch (i) {
            mt(a, a.return, i);
          }
        }
        break;
      case 27:
        l === null && e & 4 && gd(a);
      case 26:
      case 5:
        (Il(t, a), l === null && e & 4 && gf(a), e & 512 && wl(a, a.return));
        break;
      case 12:
        Il(t, a);
        break;
      case 31:
        (Il(t, a), e & 4 && Dd(t, a));
        break;
      case 13:
        (Il(t, a),
          e & 4 && Rd(t, a),
          e & 64 &&
            ((t = a.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((a = ov.bind(null, a)), Kv(t, a)))));
        break;
      case 22:
        if (((e = a.memoizedState !== null || qt), !e)) {
          var n = (l !== null && l.memoizedState !== null) || ot;
          ((l = qt),
            (u = ot),
            (qt = e),
            (ot = n) && !u
              ? ((e = 2),
                (a.subtreeFlags & 8772) !== 0 && (e |= 1),
                jl(t, a, e))
              : Il(t, a),
            (qt = l),
            (ot = u));
        }
        break;
      case 30:
        (Il(t, a), e & 512 && wl(a, a.return));
        break;
      case 7:
        e & 512 && wl(a, a.return);
      default:
        Il(t, a);
    }
  }
  function Mf(t, l) {
    for (t = t.child; t !== null;) (_d(t, l), (t = t.sibling));
  }
  function _d(t, l) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var a = t.stateNode;
          if (l) {
            var e = a.style;
            typeof e.setProperty == "function"
              ? e.setProperty("display", "none", "important")
              : (e.display = "none");
          } else {
            var u = t.stateNode,
              n = t.memoizedProps.style,
              i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display =
              i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          mt(t, t.return, f);
        }
        Df(t, l);
        break;
      case 6:
        try {
          ((t.stateNode.nodeValue = l ? "" : t.memoizedProps), (ut = !0));
        } catch (f) {
          mt(t, t.return, f);
        }
        break;
      case 18:
        try {
          var c = t.stateNode;
          l ? S0(c, !0) : S0(t.stateNode, !1);
        } catch (f) {
          mt(t, t.return, f);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Mf(t, l);
        break;
      default:
        Mf(t, l);
    }
  }
  function Df(t, l) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null;) {
        t: {
          var a = t,
            e = l;
          switch (a.tag) {
            case 4:
              _d(a, e);
              break t;
            case 22:
              a.memoizedState === null && Df(a, e);
              break t;
            default:
              Df(a, e);
          }
        }
        t = t.sibling;
      }
  }
  function pd(t) {
    var l = t.alternate;
    (l !== null && ((t.alternate = null), pd(l)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((l = t.stateNode), l !== null && gn(l)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var Ot = null,
    ll = !1;
  function Hl(t, l, a) {
    for (a = a.child; a !== null;) (Md(t, l, a), (a = a.sibling));
  }
  function Md(t, l, a) {
    if (fl && typeof fl.onCommitFiberUnmount == "function")
      try {
        fl.onCommitFiberUnmount(ru, a);
      } catch {}
    switch (a.tag) {
      case 26:
        (ot || Zt(a, l),
          Hl(t, l, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode &&
              !ot &&
              ((a = a.stateNode), a.parentNode.removeChild(a)));
        break;
      case 27:
        (ot || Zt(a, l), Xu(a));
        var e = Ot,
          u = ll;
        (Xa(a.type) && ((Ot = a.stateNode), (ll = !1)),
          Hl(t, l, a),
          C0(a.stateNode, a.type, a.memoizedProps),
          (Ot = e),
          (ll = u));
        break;
      case 5:
        (ot || Zt(a, l), Xu(a));
      case 6:
        if (
          (a.tag === 6 && Xu(a),
          (e = Ot),
          (u = ll),
          (Ot = null),
          Hl(t, l, a),
          (Ot = e),
          (ll = u),
          Ot !== null)
        )
          if (ll)
            try {
              ((Ot.nodeType === 9
                ? Ot.body
                : Ot.nodeName === "HTML"
                  ? Ot.ownerDocument.body
                  : Ot
              ).removeChild(a.stateNode),
                (ut = !0));
            } catch (n) {
              mt(a, l, n);
            }
          else
            try {
              (Ot.removeChild(a.stateNode), (ut = !0));
            } catch (n) {
              mt(a, l, n);
            }
        break;
      case 18:
        Ot !== null &&
          (ll
            ? ((t = Ot),
              g0(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                a.stateNode,
              ),
              su(t))
            : g0(Ot, a.stateNode));
        break;
      case 4:
        ((e = Ot),
          (u = ll),
          (Ot = a.stateNode.containerInfo),
          (ll = !0),
          Hl(t, l, a),
          (Ot = e),
          (ll = u));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (xa(2, a, l), ot || xa(4, a, l), Hl(t, l, a));
        break;
      case 1:
        (ot ||
          (Zt(a, l),
          (e = a.stateNode),
          typeof e.componentWillUnmount == "function" && hd(a, l, e)),
          Hl(t, l, a));
        break;
      case 21:
        Hl(t, l, a);
        break;
      case 22:
        ((ot = (e = ot) || a.memoizedState !== null), Hl(t, l, a), (ot = e));
        break;
      case 30:
        (Zt(a, l), Hl(t, l, a));
        break;
      case 7:
        (ot || Zt(a, l), Hl(t, l, a));
        break;
      default:
        Hl(t, l, a);
    }
  }
  function Dd(t, l) {
    if (
      l.memoizedState === null &&
      ((t = l.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        su(t);
      } catch (a) {
        mt(l, l.return, a);
      }
    }
  }
  function Rd(t, l) {
    if (
      l.memoizedState === null &&
      ((t = l.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        su(t);
      } catch (a) {
        mt(l, l.return, a);
      }
  }
  function Ph(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return (l === null && (l = t.stateNode = new Ad()), l);
      case 22:
        return (
          (t = t.stateNode),
          (l = t._retryCache),
          l === null && (l = t._retryCache = new Ad()),
          l
        );
      default:
        throw Error(s(435, t.tag));
    }
  }
  function mi(t, l) {
    var a = Ph(t);
    l.forEach(function (e) {
      if (!a.has(e)) {
        a.add(e);
        var u = rv.bind(null, t, e);
        e.then(u, u);
      }
    });
  }
  function $t(t, l, a) {
    var e = l.deletions;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var n = e[u],
          i = t,
          c = l,
          f = c;
        t: for (; f !== null;) {
          switch (f.tag) {
            case 27:
              if (Xa(f.type)) {
                ((Ot = f.stateNode), (ll = !1));
                break t;
              }
              break;
            case 5:
              ((Ot = f.stateNode), (ll = !1));
              break t;
            case 3:
            case 4:
              ((Ot = f.stateNode.containerInfo), (ll = !0));
              break t;
          }
          f = f.return;
        }
        if (Ot === null) throw Error(s(160));
        (Md(i, c, n),
          (Ot = null),
          (ll = !1),
          (i = n.alternate),
          i !== null && (i.return = null),
          (n.return = null));
      }
    if (l.subtreeFlags & 13886)
      for (l = l.child; l !== null;) (Ud(l, t, a), (l = l.sibling));
  }
  var xl = null;
  function Ud(t, l, a) {
    var e = t.alternate,
      u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          u & 4 &&
          ((e = t.updateQueue), (e = e !== null ? e.events : null), e !== null)
        )
          for (var n = 0; n < e.length; n++) {
            var i = e[n];
            i.ref.impl = i.nextImpl;
          }
        ($t(l, t, a),
          It(t),
          u & 4 && (xa(3, t, t.return), Qu(3, t), xa(5, t, t.return)));
        break;
      case 1:
        ($t(l, t, a),
          It(t),
          u & 512 && (ot || e === null || Zt(e, e.return)),
          u & 64 &&
            qt &&
            ((t = t.updateQueue),
            t !== null &&
              ((l = t.callbacks),
              l !== null &&
                ((a = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = a === null ? l : a.concat(l))))));
        break;
      case 26:
        if (
          ((n = xl),
          $t(l, t, a),
          It(t),
          u & 512 && (ot || e === null || Zt(e, e.return)),
          u & 4)
        )
          if (
            ((u = e !== null ? e.memoizedState : null),
            (a = t.memoizedState),
            e === null)
          )
            if (a === null)
              if (t.stateNode === null)
                if (qt)
                  t.stateNode = h0(t.type, t.memoizedProps, l.containerInfo, t);
                else {
                  t: {
                    ((l = t.type),
                      (a = t.memoizedProps),
                      (u = n.ownerDocument || n));
                    l: switch (l) {
                      case "title":
                        ((e = u.getElementsByTagName("title")[0]),
                          (!e ||
                            e[hu] ||
                            e[Qt] ||
                            e.namespaceURI === "http://www.w3.org/2000/svg" ||
                            e.hasAttribute("itemprop")) &&
                            ((e = u.createElement(l)),
                            u.head.insertBefore(
                              e,
                              u.querySelector("head > title"),
                            )),
                          Kt(e, l, a),
                          (e[Qt] = t),
                          xt(e),
                          (l = e));
                        break t;
                      case "link":
                        if (
                          (n = Y0("link", "href", u).get(l + (a.href || "")))
                        ) {
                          for (i = 0; i < n.length; i++)
                            if (
                              ((e = n[i]),
                              e.getAttribute("href") ===
                                (a.href == null || a.href === ""
                                  ? null
                                  : a.href) &&
                                e.getAttribute("rel") ===
                                  (a.rel == null ? null : a.rel) &&
                                e.getAttribute("title") ===
                                  (a.title == null ? null : a.title) &&
                                e.getAttribute("crossorigin") ===
                                  (a.crossOrigin == null
                                    ? null
                                    : a.crossOrigin))
                            ) {
                              n.splice(i, 1);
                              break l;
                            }
                        }
                        ((e = u.createElement(l)),
                          Kt(e, l, a),
                          u.head.appendChild(e));
                        break;
                      case "meta":
                        if (
                          (n = Y0("meta", "content", u).get(
                            l + (a.content || ""),
                          ))
                        ) {
                          for (i = 0; i < n.length; i++)
                            if (
                              ((e = n[i]),
                              e.getAttribute("content") ===
                                (a.content == null ? null : "" + a.content) &&
                                e.getAttribute("name") ===
                                  (a.name == null ? null : a.name) &&
                                e.getAttribute("property") ===
                                  (a.property == null ? null : a.property) &&
                                e.getAttribute("http-equiv") ===
                                  (a.httpEquiv == null ? null : a.httpEquiv) &&
                                e.getAttribute("charset") ===
                                  (a.charSet == null ? null : a.charSet))
                            ) {
                              n.splice(i, 1);
                              break l;
                            }
                        }
                        ((e = u.createElement(l)),
                          Kt(e, l, a),
                          u.head.appendChild(e));
                        break;
                      default:
                        throw Error(s(468, l));
                    }
                    ((e[Qt] = t), xt(e), (l = e));
                  }
                  t.stateNode = l;
                }
              else qt || ms(n, t.type, t.stateNode);
            else t.stateNode = B0(n, a, t.memoizedProps);
          else
            u !== a
              ? (u === null
                  ? ((l = e.stateNode),
                    l === null || ot || l.parentNode.removeChild(l))
                  : u.count--,
                a === null
                  ? qt || ms(n, t.type, t.stateNode)
                  : B0(n, a, t.memoizedProps))
              : a === null &&
                t.stateNode !== null &&
                Sf(t, t.memoizedProps, e.memoizedProps);
        break;
      case 27:
        ($t(l, t, a),
          It(t),
          u & 512 && (ot || e === null || Zt(e, e.return)),
          e !== null && u & 4 && Sf(t, t.memoizedProps, e.memoizedProps));
        break;
      case 5:
        if (
          ((n = Wl),
          (Wl = !1),
          $t(l, t, a),
          (Wl = n),
          It(t),
          u & 512 && (ot || e === null || Zt(e, e.return)),
          t.flags & 32)
        ) {
          l = t.stateNode;
          try {
            (_e(l, ""), (ut = !0));
          } catch (b) {
            mt(t, t.return, b);
          }
        }
        (u & 4 &&
          t.stateNode != null &&
          ((l = t.memoizedProps), Sf(t, l, e !== null ? e.memoizedProps : l)),
          u & 1024 && (_f = !0));
        break;
      case 6:
        if (($t(l, t, a), It(t), u & 4)) {
          if (t.stateNode === null) throw Error(s(162));
          ((l = t.memoizedProps), (a = t.stateNode));
          try {
            ((a.nodeValue = l), (ut = !0));
          } catch (b) {
            mt(t, t.return, b);
          }
        }
        break;
      case 3:
        if (
          ((ut = !1),
          (Mi = null),
          (n = xl),
          (xl = Iu(l.containerInfo)),
          $t(l, t, a),
          (xl = n),
          It(t),
          u & 4 && e !== null && e.memoizedState.isDehydrated)
        )
          try {
            su(l.containerInfo);
          } catch (b) {
            mt(t, t.return, b);
          }
        (_f && ((_f = !1), Cd(t)), (ut = !1));
        break;
      case 4:
        ((u = Wl),
          (Wl = qt),
          (e = Is()),
          (n = xl),
          (xl = Iu(t.stateNode.containerInfo)),
          $t(l, t, a),
          It(t),
          (xl = n),
          ut && Lu && (ri = !0),
          (ut = e),
          (Wl = u));
        break;
      case 12:
        ($t(l, t, a), It(t));
        break;
      case 31:
        ($t(l, t, a),
          It(t),
          u & 4 &&
            ((l = t.updateQueue),
            l !== null && ((t.updateQueue = null), mi(t, l))));
        break;
      case 13:
        ($t(l, t, a),
          It(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (e !== null && e.memoizedState !== null) &&
            (yi = cl()),
          u & 4 &&
            ((l = t.updateQueue),
            l !== null && ((t.updateQueue = null), mi(t, l))));
        break;
      case 22:
        ((n = t.memoizedState !== null),
          (i = e !== null && e.memoizedState !== null));
        var c = qt,
          f = ot,
          v = Wl;
        ((qt = c || n),
          (Wl = v || n),
          (ot = f || i),
          $t(l, t, a),
          (ot = f),
          (Wl = v),
          (qt = c),
          It(t),
          u & 8192 &&
            ((l = t.stateNode),
            (l._visibility = n ? l._visibility & -2 : l._visibility | 1),
            !n ||
              e === null ||
              i ||
              qt ||
              ot ||
              ((l = i || ot),
              (a = qt),
              (e = ot),
              (qt = n || qt),
              (ot = l),
              ja(t, 2),
              (qt = a),
              (ot = e)),
            (!n && Wl) || Mf(t, n)),
          u & 4 &&
            ((l = t.updateQueue),
            l !== null &&
              ((a = l.retryQueue),
              a !== null && ((l.retryQueue = null), mi(t, a)))));
        break;
      case 19:
        ($t(l, t, a),
          It(t),
          u & 4 &&
            ((l = t.updateQueue),
            l !== null && ((t.updateQueue = null), mi(t, l))));
        break;
      case 30:
        (u & 512 && (ot || e === null || Zt(e, e.return)),
          (u = Is()),
          (n = Lu),
          (i = (a & 335544064) === a),
          (c = t.memoizedProps),
          (Lu = i && ia(c.default, c.update) !== "none"),
          $t(l, t, a),
          It(t),
          i && e !== null && ut && (t.flags |= 4),
          (Lu = n),
          (ut = u));
        break;
      case 21:
        break;
      case 7:
        (u & 512 && (ot || e === null || Zt(e, e.return)),
          e && e.stateNode !== null && (e.stateNode._fragmentFiber = t));
      default:
        ($t(l, t, a), It(t));
    }
  }
  function It(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var a, e = t.return; e !== null;) {
          if (yd(e)) {
            a = e;
            break;
          }
          e = e.return;
        }
        e = null;
        for (var u = t.return; u !== null;) {
          if (yf(u)) {
            var n = u.stateNode;
            e === null ? (e = [n]) : e.push(n);
          }
          if (vf(u)) break;
          u = u.return;
        }
        var i = e;
        if (a == null) throw Error(s(160));
        switch (a.tag) {
          case 27:
            var c = a.stateNode,
              f = Tf(t);
            ci(t, f, c, i);
            break;
          case 5:
            var v = a.stateNode;
            a.flags & 32 && (_e(v, ""), (a.flags &= -33));
            var b = Tf(t);
            ci(t, b, v, i);
            break;
          case 3:
          case 4:
            var O = a.stateNode.containerInfo,
              m = Tf(t);
            Ef(t, m, O, i);
            break;
          default:
            throw Error(s(161));
        }
      } catch (T) {
        mt(t, t.return, T);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function Cd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var l = t;
        (Cd(l),
          l.tag === 5 &&
            l.flags & 1024 &&
            ((l = l.stateNode), (fu = !0), l.reset(), (fu = !1)),
          (t = t.sibling));
      }
  }
  function Ke(t, l) {
    if (l.subtreeFlags & 9270)
      for (l = l.child; l !== null;) (Hd(l, t), (l = l.sibling));
    else Od(l);
  }
  function Hd(t, l) {
    var a = t.alternate;
    if (a === null) bf(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (((pf = $l = !1), Td(), Ke(l, t), !$l && !ri)) {
            if (((t = Jl), t !== null))
              for (var e = 0; e < t.length; e += 3) {
                a = t[e];
                var u = t[e + 1];
                (E0(a, t[e + 2]),
                  (a = a.ownerDocument.documentElement),
                  a !== null &&
                    a.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + u + ")",
                      },
                    ));
              }
            ((t = l.containerInfo),
              (t =
                t.nodeType === 9
                  ? t.documentElement
                  : t.ownerDocument.documentElement),
              t !== null &&
                t.style.viewTransitionName === "" &&
                ((t.style.viewTransitionName = "none"),
                t.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(root)",
                  },
                ),
                t.animate(
                  { width: [0, 0], height: [0, 0] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition",
                  },
                )),
              (pf = !0));
          }
          Jl = null;
          break;
        case 5:
          Ke(l, t);
          break;
        case 4:
          ((e = $l), ($l = !1), Ke(l, t), $l && (ri = !0), ($l = e));
          break;
        case 22:
          t.memoizedState === null &&
            (a.memoizedState !== null ? bf(t, !1) : Ke(l, t));
          break;
        case 30:
          ((e = $l), (u = Td()), ($l = !1), Ke(l, t), $l && (t.flags |= 4));
          var n = t.memoizedProps,
            i = t.stateNode;
          ((l = na(n, i)), (i = na(a.memoizedProps, i)));
          var c = ia(n.default, n.update);
          (c === "none"
            ? (l = !1)
            : ((n = a.memoizedState),
              (a.memoizedState = null),
              (a = t.child),
              (tl = 0),
              (l = Nf(t, a, l, i, c, n, !0)),
              tl !== (n === null ? 0 : n.length) && (t.flags |= 32)),
            (t.flags & 4) !== 0 && l
              ? (ke(t, t.memoizedProps.onUpdate), (Jl = u))
              : u !== null && (u.push.apply(u, Jl), (Jl = u)),
            ($l = (t.flags & 32) !== 0 ? !0 : e));
          break;
        default:
          Ke(l, t);
      }
  }
  function Il(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null;) (Nd(t, l.alternate, l), (l = l.sibling));
  }
  function ja(t, l) {
    for (t = t.child; t !== null;) {
      var a = t,
        e = l;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (xa(4, a, a.return), ja(a, e));
          break;
        case 1:
          Zt(a, a.return);
          var u = a.stateNode;
          (typeof u.componentWillUnmount == "function" && hd(a, a.return, u),
            ja(a, e));
          break;
        case 27:
          (e & 2) !== 0 && C0(a.stateNode, a.type, a.memoizedProps);
        case 5:
          (Zt(a, a.return), (a.tag !== 5 && a.tag !== 27) || Xu(a), ja(a, e));
          break;
        case 6:
          Xu(a);
          break;
        case 26:
          (Zt(a, a.return),
            (u = a.stateNode),
            a.memoizedState !== null ||
              u === null ||
              ot ||
              u.parentNode.removeChild(u),
            ja(a, e));
          break;
        case 22:
          a.memoizedState === null && ja(a, e);
          break;
        case 30:
          (Zt(a, a.return), ja(a, e));
          break;
        case 7:
          Zt(a, a.return);
        default:
          ja(a, e);
      }
      t = t.sibling;
    }
  }
  function jl(t, l, a) {
    for (
      a = (l.subtreeFlags & 8772) !== 0 ? a : a & -2, l = l.child;
      l !== null;
    ) {
      var e = l.alternate,
        u = t,
        n = l,
        i = n.flags,
        c = (a & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (jl(u, n, a), Qu(4, n));
          break;
        case 1:
          if (
            (jl(u, n, a),
            (e = n),
            (u = e.stateNode),
            typeof u.componentDidMount == "function")
          )
            try {
              u.componentDidMount();
            } catch (b) {
              mt(e, e.return, b);
            }
          if (((e = n), (u = e.updateQueue), u !== null)) {
            var f = e.stateNode;
            try {
              var v = u.shared.hiddenCallbacks;
              if (v !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < v.length; u++)
                  lr(v[u], f);
            } catch (b) {
              mt(e, e.return, b);
            }
          }
          (c && i & 64 && md(n), wl(n, n.return));
          break;
        case 27:
          (a & 2) !== 0 && gd(n);
        case 5:
          ((n.tag !== 5 && n.tag !== 27) || vd(n),
            jl(u, n, a),
            c && e === null && i & 4 && gf(n),
            wl(n, n.return));
          break;
        case 6:
          vd(n);
          break;
        case 26:
          ((f = n.stateNode),
            n.memoizedState !== null ||
              f === null ||
              qt ||
              ms(Iu(f.ownerDocument), n.type, f),
            jl(u, n, a),
            c && e === null && i & 4 && gf(n),
            wl(n, n.return));
          break;
        case 12:
          jl(u, n, a);
          break;
        case 31:
          (jl(u, n, a), c && i & 4 && Dd(u, n));
          break;
        case 13:
          (jl(u, n, a), c && i & 4 && Rd(u, n));
          break;
        case 22:
          (n.memoizedState === null && jl(u, n, a), wl(n, n.return));
          break;
        case 30:
          (jl(u, n, a), wl(n, n.return));
          break;
        case 7:
          wl(n, n.return);
        default:
          jl(u, n, a);
      }
      l = l.sibling;
    }
  }
  function Rf(t, l) {
    var a = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (a = t.memoizedState.cachePool.pool),
      (t = null),
      l.memoizedState !== null &&
        l.memoizedState.cachePool !== null &&
        (t = l.memoizedState.cachePool.pool),
      t !== a && (t != null && t.refCount++, a != null && pu(a)));
  }
  function Uf(t, l) {
    ((t = null),
      l.alternate !== null && (t = l.alternate.memoizedState.cache),
      (l = l.memoizedState.cache),
      l !== t && (l.refCount++, t != null && pu(t)));
  }
  function pl(t, l, a, e) {
    var u = (a & 335544064) === a;
    if (l.subtreeFlags & (u ? 10262 : 10256))
      for (l = l.child; l !== null;) (xd(t, l, a, e), (l = l.sibling));
    else u && zd(l);
  }
  function xd(t, l, a, e) {
    var u = (a & 335544064) === a;
    u &&
      l.alternate === null &&
      l.return !== null &&
      l.return.alternate !== null &&
      oi(l);
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (pl(t, l, a, e), n & 2048 && Qu(9, l));
        break;
      case 1:
        pl(t, l, a, e);
        break;
      case 3:
        (pl(t, l, a, e),
          u &&
            pf &&
            ((t = t.containerInfo),
            (t =
              t.nodeType === 9
                ? t.body
                : t.nodeName === "HTML"
                  ? t.ownerDocument.body
                  : t),
            t.style.viewTransitionName === "root" &&
              (t.style.viewTransitionName = ""),
            (t = t.ownerDocument.documentElement),
            t !== null &&
              t.style.viewTransitionName === "none" &&
              (t.style.viewTransitionName = "")),
          n & 2048 &&
            ((n = null),
            l.alternate !== null && (n = l.alternate.memoizedState.cache),
            (l = l.memoizedState.cache),
            l !== n && (l.refCount++, n != null && pu(n))));
        break;
      case 12:
        if (n & 2048) {
          (pl(t, l, a, e), (n = l.stateNode));
          try {
            var i = l.memoizedProps,
              c = i.id,
              f = i.onPostCommit;
            typeof f == "function" &&
              f(
                c,
                l.alternate === null ? "mount" : "update",
                n.passiveEffectDuration,
                -0,
              );
          } catch (v) {
            mt(l, l.return, v);
          }
        } else pl(t, l, a, e);
        break;
      case 31:
        pl(t, l, a, e);
        break;
      case 13:
        pl(t, l, a, e);
        break;
      case 23:
        break;
      case 22:
        ((i = l.stateNode),
          (c = l.alternate),
          l.memoizedState !== null
            ? (u && c !== null && c.memoizedState === null && oi(c),
              i._visibility & 2 ? pl(t, l, a, e) : Vu(t, l))
            : (u && c !== null && c.memoizedState !== null && oi(l),
              i._visibility & 2
                ? pl(t, l, a, e)
                : ((i._visibility |= 2),
                  we(t, l, a, e, (l.subtreeFlags & 10256) !== 0 || !1))),
          n & 2048 && Rf(c, l));
        break;
      case 24:
        (pl(t, l, a, e), n & 2048 && Uf(l.alternate, l));
        break;
      case 30:
        (u &&
          ((n = l.alternate), n !== null && (Fl(n.child, !0), Fl(l.child, !0))),
          pl(t, l, a, e));
        break;
      default:
        pl(t, l, a, e);
    }
  }
  function we(t, l, a, e, u) {
    for (
      u = u && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child;
      l !== null;
    ) {
      var n = t,
        i = l,
        c = a,
        f = e,
        v = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (we(n, i, c, f, u), Qu(8, i));
          break;
        case 23:
          break;
        case 22:
          var b = i.stateNode;
          (i.memoizedState !== null
            ? b._visibility & 2
              ? we(n, i, c, f, u)
              : Vu(n, i)
            : ((b._visibility |= 2), we(n, i, c, f, u)),
            u && v & 2048 && Rf(i.alternate, i));
          break;
        case 24:
          (we(n, i, c, f, u), u && v & 2048 && Uf(i.alternate, i));
          break;
        default:
          we(n, i, c, f, u);
      }
      l = l.sibling;
    }
  }
  function Vu(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null;) {
        var a = t,
          e = l,
          u = e.flags;
        switch (e.tag) {
          case 22:
            (Vu(a, e), u & 2048 && Rf(e.alternate, e));
            break;
          case 24:
            (Vu(a, e), u & 2048 && Uf(e.alternate, e));
            break;
          default:
            Vu(a, e);
        }
        l = l.sibling;
      }
  }
  var he = 8192;
  function ve(t, l, a) {
    if (t.subtreeFlags & he)
      for (t = t.child; t !== null;) (jd(t, l, a), (t = t.sibling));
  }
  function jd(t, l, a) {
    switch (t.tag) {
      case 26:
        (ve(t, l, a),
          t.flags & he &&
            (t.memoizedState !== null
              ? ny(a, xl, t.memoizedState, t.memoizedProps)
              : ((t = t.stateNode), (l & 335544128) === l && L0(a, t))));
        break;
      case 5:
        (ve(t, l, a),
          t.flags & he &&
            ((t = t.stateNode), (l & 335544128) === l && L0(a, t)));
        break;
      case 3:
      case 4:
        var e = xl;
        ((xl = Iu(t.stateNode.containerInfo)), ve(t, l, a), (xl = e));
        break;
      case 22:
        t.memoizedState === null &&
          ((e = t.alternate),
          e !== null && e.memoizedState !== null
            ? ((e = he), (he = 16777216), ve(t, l, a), (he = e))
            : ve(t, l, a));
        break;
      case 30:
        if (
          (t.flags & he) !== 0 &&
          ((e = t.memoizedProps.name), e != null && e !== "auto")
        ) {
          var u = t.stateNode;
          ((u.paired = null), ml === null && (ml = new Map()), ml.set(e, u));
        }
        ve(t, l, a);
        break;
      default:
        ve(t, l, a);
    }
  }
  function qd(t) {
    var l = t.alternate;
    if (l !== null && ((t = l.child), t !== null)) {
      l.child = null;
      do ((l = t.sibling), (t.sibling = null), (t = l));
      while (t !== null);
    }
  }
  function Zu(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var e = l[a];
          ((Bt = e), Yd(e, t));
        }
      qd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (Bd(t), (t = t.sibling));
  }
  function Bd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Zu(t), t.flags & 2048 && xa(9, t, t.return));
        break;
      case 3:
        Zu(t);
        break;
      case 12:
        Zu(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null &&
        l._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((l._visibility &= -3), hi(t))
          : Zu(t);
        break;
      default:
        Zu(t);
    }
  }
  function hi(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var e = l[a];
          ((Bt = e), Yd(e, t));
        }
      qd(t);
    }
    for (t = t.child; t !== null;) {
      switch (((l = t), l.tag)) {
        case 0:
        case 11:
        case 15:
          (xa(8, l, l.return), hi(l));
          break;
        case 22:
          ((a = l.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), hi(l)));
          break;
        default:
          hi(l);
      }
      t = t.sibling;
    }
  }
  function Yd(t, l) {
    for (; Bt !== null;) {
      var a = Bt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          xa(8, a, l);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var e = a.memoizedState.cachePool.pool;
            e != null && e.refCount++;
          }
          break;
        case 24:
          pu(a.memoizedState.cache);
      }
      if (((e = a.child), e !== null)) ((e.return = a), (Bt = e));
      else
        t: for (a = t; Bt !== null;) {
          e = Bt;
          var u = e.sibling,
            n = e.return;
          if ((pd(e), e === a)) {
            Bt = null;
            break t;
          }
          if (u !== null) {
            ((u.return = n), (Bt = u));
            break t;
          }
          Bt = n;
        }
    }
  }
  var tv = {
      getCacheForType: function (t) {
        var l = Xt(Mt),
          a = l.data.get(t);
        return (a === void 0 && ((a = t()), l.data.set(t, a)), a);
      },
      cacheSignal: function () {
        return Xt(Mt).controller.signal;
      },
    },
    lv = typeof WeakMap == "function" ? WeakMap : Map,
    ft = 0,
    St = null,
    I = null,
    P = 0,
    dt = 0,
    hl = null,
    qa = !1,
    Je = !1,
    Cf = !1,
    va = 0,
    _t = 0,
    Ba = 0,
    ye = 0,
    vi = 0,
    vl = 0,
    Fe = 0,
    Ku = null,
    al = null,
    Hf = !1,
    yi = 0,
    Gd = 0,
    gi = 1 / 0,
    Si = null,
    Ya = null,
    At = 0,
    ql = null,
    ge = null,
    kl = 0,
    xf = 0,
    jf = null,
    Qd = null,
    We = null,
    $e = null,
    Ie = null,
    wu = 0,
    Ti = null;
  function yl() {
    return (ft & 2) !== 0 && P !== 0 ? P & -P : H.T !== null ? Kf() : Ls();
  }
  function Xd() {
    if (vl === 0)
      if ((P & 536870912) === 0 || F) {
        var t = mn;
        ((mn <<= 1), (mn & 3932160) === 0 && (mn = 262144), (vl = t));
      } else vl = 536870912;
    return ((t = Lt.current), t !== null && (t.flags |= 32), vl);
  }
  function ke(t, l) {
    if (l != null) {
      var a = t.stateNode,
        e = a.ref;
      (e === null && (e = a.ref = b0(na(t.memoizedProps, a))),
        $e === null && ($e = []),
        $e.push(l.bind(null, e)));
    }
  }
  function el(t, l, a) {
    (((t === St && (dt === 2 || dt === 9)) || t.cancelPendingCommit !== null) &&
      (Pe(t, 0), Ga(t, P, vl, !1)),
      mu(t, a),
      ((ft & 2) === 0 || t !== St) &&
        (t === St &&
          ((ft & 2) === 0 && (ye |= a), _t === 4 && Ga(t, P, vl, !1)),
        Pl(t)));
  }
  function Ld(t, l, a) {
    if ((ft & 6) !== 0) throw Error(s(327));
    var e = (!a && (l & 127) === 0 && (l & t.expiredLanes) === 0) || du(t, l),
      u = e ? uv(t, l) : Bf(t, l, !0),
      n = e;
    do {
      if (u === 0) {
        Je && !e && Ga(t, l, 0, !1);
        break;
      } else {
        if (((a = t.current.alternate), n && !av(a))) {
          ((u = Bf(t, l, !1)), (n = !1));
          continue;
        }
        if (u === 2) {
          if (((n = l), t.errorRecoveryDisabledLanes & n)) var i = 0;
          else
            ((i = t.pendingLanes & -536870913),
              (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
          if (i !== 0) {
            l = i;
            t: {
              var c = t;
              u = Ku;
              var f = c.current.memoizedState.isDehydrated;
              if (
                (f && (Pe(c, i).flags |= 256),
                (i = Bf(c, i, !1)),
                i !== 2 && i !== 6)
              ) {
                if (Cf && !f) {
                  ((c.errorRecoveryDisabledLanes |= n), (ye |= n), (u = 4));
                  break t;
                }
                ((n = al),
                  (al = u),
                  n !== null &&
                    (al === null ? (al = n) : al.push.apply(al, n)));
              }
              u = i;
            }
            if (((n = !1), u !== 2)) continue;
          }
        }
        if (u === 1) {
          (Pe(t, 0), Ga(t, l, 0, !0));
          break;
        }
        t: {
          switch (((e = t), (n = u), n)) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((l & 4194048) !== l && (l & 62914560) !== l) break;
            case 6:
              Ga(e, l, vl, !qa);
              break t;
            case 2:
              al = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((l & 62914560) === l && ((u = yi + 300 - cl()), 10 < u)) {
            if ((Ga(e, l, vl, !qa), vn(e, 0, !0) !== 0)) break t;
            ((kl = l),
              (e.timeoutHandle = as(
                Vd.bind(
                  null,
                  e,
                  a,
                  al,
                  Si,
                  Hf,
                  l,
                  vl,
                  ye,
                  Fe,
                  qa,
                  n,
                  "Throttled",
                  -0,
                  0,
                ),
                u,
              )));
            break t;
          }
          Vd(e, a, al, Si, Hf, l, vl, ye, Fe, qa, n, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Pl(t);
  }
  function Vd(t, l, a, e, u, n, i, c, f, v, b, O, m, T) {
    t.timeoutHandle = -1;
    var D = l.subtreeFlags,
      C = (n & 335544064) === n;
    if (
      ((O = null),
      (C || D & 8192 || (D & 16785408) === 16785408) &&
        ((O = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Vl,
        }),
        (ml = null),
        jd(l, n, O),
        C &&
          ((D = O),
          (C = t.containerInfo),
          (C = (C.nodeType === 9 ? C : C.ownerDocument).__reactViewTransition),
          C != null &&
            (D.count++,
            (D.waitingForViewTransition = !0),
            (D = tn.bind(D)),
            C.finished.then(D, D))),
        (D =
          (n & 62914560) === n
            ? yi - cl()
            : (n & 4194048) === n
              ? Gd - cl()
              : 0),
        (D = iy(O, D)),
        D !== null))
    ) {
      ((kl = n),
        (t.cancelPendingCommit = D(
          Id.bind(null, t, l, n, a, e, u, i, c, f, v, b, O, null, m, T),
        )),
        Ga(t, n, i, !v));
      return;
    }
    Id(t, l, n, a, e, u, i, c, f, v, b, O);
  }
  function av(t) {
    for (var l = t; ;) {
      var a = l.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        l.flags & 16384 &&
        ((a = l.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var e = 0; e < a.length; e++) {
          var u = a[e],
            n = u.getSnapshot;
          u = u.value;
          try {
            if (!rl(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = l.child), l.subtreeFlags & 16384 && a !== null))
        ((a.return = l), (l = a));
      else {
        if (l === t) break;
        for (; l.sibling === null;) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        ((l.sibling.return = l.return), (l = l.sibling));
      }
    }
    return !0;
  }
  function Ga(t, l, a, e) {
    ((l = Bs(t, l)),
      (l &= ~vi),
      (l &= ~ye),
      (t.suspendedLanes |= l),
      (t.pingedLanes &= ~l),
      e && (t.warmLanes |= l),
      (e = t.expirationTimes));
    for (var u = l; 0 < u;) {
      var n = 31 - sl(u),
        i = 1 << n;
      ((e[n] = -1), (u &= ~i));
    }
    a !== 0 && Gs(t, a, l);
  }
  function Ei() {
    return (ft & 6) === 0 ? (Ju(0), !1) : !0;
  }
  function qf() {
    if (I !== null) {
      if (dt === 0) var t = I.return;
      else ((t = I), (sa = ue = null), Vc(t), (Ge = null), (Ru = 0), (t = I));
      for (; t !== null;) (dd(t.alternate, t), (t = t.return));
      I = null;
    }
  }
  function Pe(t, l) {
    var a = t.timeoutHandle;
    return (
      a !== -1 && ((t.timeoutHandle = -1), _v(a)),
      (a = t.cancelPendingCommit),
      a !== null && ((t.cancelPendingCommit = null), a()),
      (kl = 0),
      qf(),
      (St = t),
      (I = a = ca(t.current, null)),
      (P = l),
      (dt = 0),
      (hl = null),
      (qa = !1),
      (Je = du(t, l)),
      (Cf = !1),
      (Fe = vl = vi = ye = Ba = _t = 0),
      (al = Ku = null),
      (Hf = !1),
      (va = Bs(t, l)),
      Mn(),
      a
    );
  }
  function Zd(t, l) {
    ((w = null),
      (H.H = Pn),
      l === Ye || l === Gn
        ? ((l = Io()), (dt = 3))
        : l === Rc
          ? ((l = Io()), (dt = 4))
          : (dt =
              l === uf
                ? 8
                : l !== null &&
                    typeof l == "object" &&
                    typeof l.then == "function"
                  ? 6
                  : 1),
      (hl = l),
      I === null && ((_t = 1), ti(t, Ol(l, t.current))));
  }
  function Kd() {
    var t = Lt.current;
    return t === null
      ? !0
      : (P & 4194048) === P
        ? Jt === null
        : (P & 62914560) === P || (P & 536870912) !== 0
          ? t === Jt
          : !1;
  }
  function wd() {
    var t = H.H;
    return ((H.H = Pn), t === null ? Pn : t);
  }
  function Jd() {
    var t = H.A;
    return ((H.A = tv), t);
  }
  function bi() {
    ((_t = 4),
      qa || ((P & 4194048) !== P && Lt.current !== null) || (Je = !0),
      ((Ba & 134217727) === 0 && (ye & 134217727) === 0) ||
        St === null ||
        Ga(St, P, vl, !1));
  }
  function Bf(t, l, a) {
    var e = ft;
    ft |= 2;
    var u = wd(),
      n = Jd();
    ((St !== t || P !== l) && ((Si = null), Pe(t, l)), (l = !1));
    var i = _t;
    t: do
      try {
        if (dt !== 0 && I !== null) {
          var c = I,
            f = hl;
          switch (dt) {
            case 8:
              (qf(), (i = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Lt.current === null && (l = !0);
              var v = dt;
              if (((dt = 0), (hl = null), tu(t, c, f, v), a && Je)) {
                i = 0;
                break t;
              }
              break;
            default:
              ((v = dt), (dt = 0), (hl = null), tu(t, c, f, v));
          }
        }
        (ev(), (i = _t));
        break;
      } catch (b) {
        Zd(t, b);
      }
    while (!0);
    return (
      l && t.shellSuspendCounter++,
      (sa = ue = null),
      (ft = e),
      (H.H = u),
      (H.A = n),
      I === null && ((St = null), (P = 0), Mn()),
      i
    );
  }
  function ev() {
    for (; I !== null;) Fd(I);
  }
  function uv(t, l) {
    var a = ft;
    ft |= 2;
    var e = wd(),
      u = Jd();
    St !== t || P !== l
      ? ((Si = null), (gi = cl() + 500), Pe(t, l))
      : (Je = du(t, l));
    t: do
      try {
        if (dt !== 0 && I !== null) {
          l = I;
          var n = hl;
          l: switch (dt) {
            case 1:
              ((dt = 0), (hl = null), tu(t, l, n, 1));
              break;
            case 2:
            case 9:
              if (Wo(n)) {
                ((dt = 0), (hl = null), Wd(l));
                break;
              }
              ((l = function () {
                ((dt !== 2 && dt !== 9) || St !== t || (dt = 7), Pl(t));
              }),
                n.then(l, l));
              break t;
            case 3:
              dt = 7;
              break t;
            case 4:
              dt = 5;
              break t;
            case 7:
              Wo(n)
                ? ((dt = 0), (hl = null), Wd(l))
                : ((dt = 0), (hl = null), tu(t, l, n, 7));
              break;
            case 5:
              var i = null;
              switch (I.tag) {
                case 26:
                  i = I.memoizedState;
                case 5:
                case 27:
                  var c = I;
                  if (i ? Q0(i) : c.stateNode.complete) {
                    ((dt = 0), (hl = null));
                    var f = c.sibling;
                    if (f !== null) I = f;
                    else {
                      var v = c.return;
                      v !== null ? ((I = v), zi(v)) : (I = null);
                    }
                    break l;
                  }
              }
              ((dt = 0), (hl = null), tu(t, l, n, 5));
              break;
            case 6:
              ((dt = 0), (hl = null), tu(t, l, n, 6));
              break;
            case 8:
              (qf(), (_t = 6));
              break t;
            default:
              throw Error(s(462));
          }
        }
        nv();
        break;
      } catch (b) {
        Zd(t, b);
      }
    while (!0);
    return (
      (sa = ue = null),
      (H.H = e),
      (H.A = u),
      (ft = a),
      I !== null ? 0 : ((St = null), (P = 0), Mn(), _t)
    );
  }
  function nv() {
    for (; I !== null && !zm();) Fd(I);
  }
  function Fd(t) {
    var l = od(t.alternate, t, va);
    ((t.memoizedProps = t.pendingProps), l === null ? zi(t) : (I = l));
  }
  function Wd(t) {
    var l = t,
      a = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = ed(a, l, l.pendingProps, l.type, void 0, P);
        break;
      case 11:
        l = ed(a, l, l.pendingProps, l.type.render, l.ref, P);
        break;
      case 5:
        Vc(l);
        var e = l;
        e === jt &&
          (F
            ? (xn(e), e.tag === 5 && e.stateNode != null && (Et = e.stateNode))
            : (xn(e), (F = !0)));
      default:
        (dd(a, l), (l = I = Yo(l, va)), (l = od(a, l, va)));
    }
    ((t.memoizedProps = t.pendingProps), l === null ? zi(t) : (I = l));
  }
  function tu(t, l, a, e) {
    ((sa = ue = null), Vc(l), (Ge = null), (Ru = 0));
    var u = l.return;
    try {
      if (wh(t, u, l, a, P)) {
        ((_t = 1), ti(t, Ol(a, t.current)), (I = null));
        return;
      }
    } catch (n) {
      if (u !== null) throw ((I = u), n);
      ((_t = 1), ti(t, Ol(a, t.current)), (I = null));
      return;
    }
    l.flags & 32768
      ? (F || e === 1
          ? (t = !0)
          : Je || (P & 536870912) !== 0
            ? (t = !1)
            : ((qa = t = !0),
              (e === 2 || e === 9 || e === 3 || e === 6) &&
                ((e = Lt.current),
                e !== null && e.tag === 13 && (e.flags |= 16384))),
        $d(l, t))
      : zi(l);
  }
  function zi(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        $d(l, qa);
        return;
      }
      t = l.return;
      var a = $h(l.alternate, l, va);
      if (a !== null) {
        I = a;
        return;
      }
      if (((l = l.sibling), l !== null)) {
        I = l;
        return;
      }
      I = l = t;
    } while (l !== null);
    _t === 0 && (_t = 5);
  }
  function $d(t, l) {
    do {
      var a = Ih(t.alternate, t);
      if (a !== null) {
        ((a.flags &= 32767), (I = a));
        return;
      }
      if (
        ((a = t.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !l && ((t = t.sibling), t !== null))
      ) {
        I = t;
        return;
      }
      I = t = a;
    } while (t !== null);
    ((_t = 6), (I = null));
  }
  function Id(t, l, a, e, u, n, i, c, f, v, b, O) {
    t.cancelPendingCommit = null;
    do Oi();
    while (At !== 0);
    if ((ft & 6) !== 0) throw Error(s(327));
    if (l !== null) {
      if (l === t.current) throw Error(s(177));
      (t === St && ((I = St = null), (P = 0)),
        (ge = l),
        (ql = t),
        (kl = a),
        (jf = u),
        (Qd = e),
        iv(t, l, a, i, c, f, O));
    }
  }
  function iv(t, l, a, e, u, n, i) {
    var c = l.lanes | l.childLanes;
    if (
      ((xf = c),
      (c |= gc),
      Cm(t, a, c, e, u, n),
      ($e = null),
      (a & 335544064) === a
        ? ((Ie = xh(t)), (e = 10262))
        : ((Ie = null), (e = 10256)),
      (l.subtreeFlags & e) !== 0 || (l.flags & e) !== 0
        ? ((t.callbackNode = null),
          (t.callbackPriority = 0),
          dv(rn, function () {
            return (Xf(), null);
          }))
        : ((t.callbackNode = null), (t.callbackPriority = 0)),
      (fi = !1),
      (e = (l.flags & 13878) !== 0),
      (l.subtreeFlags & 13878) !== 0 || e)
    ) {
      ((e = H.T), (H.T = null), (u = Z.p), (Z.p = 2), (n = ft), (ft |= 4));
      try {
        kh(t, l, a);
      } finally {
        ((ft = n), (Z.p = u), (H.T = e));
      }
    }
    ((At = 1),
      fi
        ? (We = Cv(i, t.containerInfo, Ie, Yf, Gf, fv, Qf, Xf, cv))
        : (Yf(), Gf(), Qf()));
  }
  function cv(t) {
    if (At !== 0) {
      var l = ql.onRecoverableError;
      l(t, { componentStack: null });
    }
  }
  function fv() {
    At === 3 && ((At = 0), Hd(ge, ql), (At = 4));
  }
  function Yf() {
    if (At === 1) {
      At = 0;
      var t = ql,
        l = ge,
        a = kl,
        e = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || e) {
        ((e = H.T), (H.T = null));
        var u = Z.p;
        Z.p = 2;
        var n = ft;
        ft |= 4;
        try {
          ((Lu = ri = !1), Ud(l, t, a), (a = Pf));
          var i = Mo(t.containerInfo),
            c = a.focusedElem,
            f = a.selectionRange;
          if (
            i !== c &&
            c &&
            c.ownerDocument &&
            po(c.ownerDocument.documentElement, c)
          ) {
            if (f !== null && dc(c)) {
              var v = f.start,
                b = f.end;
              if ((b === void 0 && (b = v), "selectionStart" in c))
                ((c.selectionStart = v),
                  (c.selectionEnd = Math.min(b, c.value.length)));
              else {
                var O = c.ownerDocument || document,
                  m = (O && O.defaultView) || window;
                if (m.getSelection) {
                  var T = m.getSelection(),
                    D = c.textContent.length,
                    C = Math.min(f.start, D),
                    J = f.end === void 0 ? C : Math.min(f.end, D);
                  !T.extend && C > J && ((i = J), (J = C), (C = i));
                  var h = _o(c, C),
                    o = _o(c, J);
                  if (
                    h &&
                    o &&
                    (T.rangeCount !== 1 ||
                      T.anchorNode !== h.node ||
                      T.anchorOffset !== h.offset ||
                      T.focusNode !== o.node ||
                      T.focusOffset !== o.offset)
                  ) {
                    var S = O.createRange();
                    (S.setStart(h.node, h.offset),
                      T.removeAllRanges(),
                      C > J
                        ? (T.addRange(S), T.extend(o.node, o.offset))
                        : (S.setEnd(o.node, o.offset), T.addRange(S)));
                  }
                }
              }
            }
            for (O = [], T = c; (T = T.parentNode);)
              T.nodeType === 1 &&
                O.push({ element: T, left: T.scrollLeft, top: T.scrollTop });
            for (
              typeof c.focus == "function" && c.focus(), c = 0;
              c < O.length;
              c++
            ) {
              var z = O[c];
              ((z.element.scrollLeft = z.left), (z.element.scrollTop = z.top));
            }
          }
          ((fu = !!kf), (Pf = kf = null));
        } finally {
          ((ft = n), (Z.p = u), (H.T = e));
        }
      }
      ((t.current = l), (At = 2));
    }
  }
  function Gf() {
    if (At === 2) {
      At = 0;
      var t = ql,
        l = ge,
        a = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || a) {
        ((a = H.T), (H.T = null));
        var e = Z.p;
        Z.p = 2;
        var u = ft;
        ft |= 4;
        try {
          Nd(t, l.alternate, l);
        } finally {
          ((ft = u), (Z.p = e), (H.T = a));
        }
      }
      At = 3;
    }
  }
  function Qf() {
    if (At === 4 || At === 3) {
      At = 0;
      var t = We;
      ((We = null), Om());
      var l = ql,
        a = ge,
        e = kl,
        u = Qd,
        n = (e & 335544064) === e ? 10262 : 10256;
      if (
        ((a.subtreeFlags & n) !== 0 || (a.flags & n) !== 0
          ? (At = 5)
          : ((At = 0), (ge = ql = null), kd(l, l.pendingLanes)),
        (n = l.pendingLanes),
        n === 0 && (Ya = null),
        Fi(e),
        (a = a.stateNode),
        fl && typeof fl.onCommitFiberRoot == "function")
      )
        try {
          fl.onCommitFiberRoot(ru, a, void 0, (a.current.flags & 128) === 128);
        } catch {}
      if (u !== null) {
        ((a = H.T), (n = Z.p), (Z.p = 2), (H.T = null));
        try {
          for (var i = l.onRecoverableError, c = 0; c < u.length; c++) {
            var f = u[c];
            i(f.value, { componentStack: f.stack });
          }
        } finally {
          ((H.T = a), (Z.p = n));
        }
      }
      if (
        ((u = $e),
        (i = Ie),
        (Ie = null),
        u !== null && (($e = null), i === null && (i = []), t !== null))
      )
        for (f = 0; f < u.length; f++)
          ((a = (0, u[f])(i)), a !== void 0 && t.finished.finally(a));
      ((kl & 3) !== 0 && Oi(),
        Pl(l),
        (n = l.pendingLanes),
        (e & 261930) !== 0 && (n & 42) !== 0
          ? l === Ti
            ? wu++
            : ((wu = 0), (Ti = l))
          : ((wu = 0), (Ti = null)),
        Ju(0));
    }
  }
  function kd(t, l) {
    (t.pooledCacheLanes &= l) === 0 &&
      ((l = t.pooledCache), l != null && ((t.pooledCache = null), pu(l)));
  }
  function Oi() {
    return (
      We !== null && (We.skipTransition(), (We = null)),
      Yf(),
      Gf(),
      Qf(),
      Xf()
    );
  }
  function Xf() {
    if (At !== 5) return !1;
    var t = ql,
      l = xf;
    xf = 0;
    var a = Fi(kl),
      e = H.T,
      u = Z.p;
    try {
      ((Z.p = 32 > a ? 32 : a), (H.T = null), (a = jf), (jf = null));
      var n = ql,
        i = kl;
      if (((At = 0), (ge = ql = null), (kl = 0), (ft & 6) !== 0))
        throw Error(s(331));
      var c = ft;
      if (
        ((ft |= 4),
        Bd(n.current),
        xd(n, n.current, i, a),
        (ft = c),
        Ju(0, !1),
        fl && typeof fl.onPostCommitFiberRoot == "function")
      )
        try {
          fl.onPostCommitFiberRoot(ru, n);
        } catch {}
      return !0;
    } finally {
      ((Z.p = u), (H.T = e), kd(t, l));
    }
  }
  function Pd(t, l, a) {
    ((l = Ol(a, l)),
      (l = ef(t.stateNode, l, 2)),
      (t = Ra(t, l, 2)),
      t !== null && (mu(t, 2), Pl(t)));
  }
  function mt(t, l, a) {
    if (t.tag === 3) Pd(t, t, a);
    else
      for (; l !== null;) {
        if (l.tag === 3) {
          Pd(l, t, a);
          break;
        } else if (l.tag === 1) {
          var e = l.stateNode;
          if (
            typeof l.type.getDerivedStateFromError == "function" ||
            (typeof e.componentDidCatch == "function" &&
              (Ya === null || !Ya.has(e)))
          ) {
            ((t = Ol(a, t)),
              (a = Wr(2)),
              (e = Ra(l, a, 2)),
              e !== null && ($r(a, e, l, t), mu(e, 2), Pl(e)));
            break;
          }
        }
        l = l.return;
      }
  }
  function Lf(t, l, a) {
    var e = t.pingCache;
    if (e === null) {
      e = t.pingCache = new lv();
      var u = new Set();
      e.set(l, u);
    } else ((u = e.get(l)), u === void 0 && ((u = new Set()), e.set(l, u)));
    u.has(a) ||
      ((Cf = !0), u.add(a), (t = sv.bind(null, t, l, a)), l.then(t, t));
  }
  function sv(t, l, a) {
    var e = t.pingCache;
    (e !== null && e.delete(l),
      (t.pingedLanes |= t.suspendedLanes & a),
      (t.warmLanes &= ~a),
      St === t &&
        (P & a) === a &&
        ((_t === 4 || (_t === 3 && (P & 62914560) === P && 300 > cl() - yi)) &&
        (ft & 2) === 0
          ? Pe(t, 0)
          : (vi |= a),
        Fe === P && (Fe = 0)),
      Pl(t));
  }
  function t0(t, l) {
    (l === 0 && (l = Ys()), (t = le(t, l)), t !== null && (mu(t, l), Pl(t)));
  }
  function ov(t) {
    var l = t.memoizedState,
      a = 0;
    (l !== null && (a = l.retryLane), t0(t, a));
  }
  function rv(t, l) {
    var a = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var e = t.stateNode,
          u = t.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        e = t.stateNode;
        break;
      case 22:
        e = t.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    (e !== null && e.delete(l), t0(t, a));
  }
  function dv(t, l) {
    return Zi(t, l);
  }
  var lu = null,
    au = null,
    Vf = !1,
    Ai = !1,
    Zf = !1,
    Qa = 0;
  function Pl(t) {
    (t !== au &&
      t.next === null &&
      (au === null ? (lu = au = t) : (au = au.next = t)),
      (Ai = !0),
      Vf || ((Vf = !0), hv()));
  }
  function Ju(t, l) {
    if (!Zf && Ai) {
      Zf = !0;
      do
        for (var a = !1, e = lu; e !== null;) {
          if (t !== 0) {
            var u = e.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = e.suspendedLanes,
                c = e.pingedLanes;
              ((n = (1 << (31 - sl(42 | t) + 1)) - 1),
                (n &= u & ~(i & ~c)),
                (n = n & 201326741 ? (n & 201326741) | 1 : n ? n | 2 : 0));
            }
            n !== 0 && ((a = !0), u0(e, n));
          } else
            ((n = P),
              (n = vn(
                e,
                e === St ? n : 0,
                e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
              )),
              (n & 3) === 0 || du(e, n) || ((a = !0), u0(e, n)));
          e = e.next;
        }
      while (a);
      Zf = !1;
    }
  }
  function mv() {
    l0();
  }
  function l0() {
    Ai = Vf = !1;
    var t = 0;
    Qa !== 0 && Nv() && (t = Qa);
    for (var l = cl(), a = null, e = lu; e !== null;) {
      var u = e.next,
        n = a0(e, l);
      (n === 0
        ? ((e.next = null),
          a === null ? (lu = u) : (a.next = u),
          u === null && (au = a))
        : ((a = e), (t !== 0 || (n & 3) !== 0) && (Ai = !0)),
        (e = u));
    }
    ((At !== 0 && At !== 5) || Ju(t), Qa !== 0 && (Qa = 0));
  }
  function a0(t, l) {
    for (
      var a = t.suspendedLanes,
        e = t.pingedLanes,
        u = t.expirationTimes,
        n = t.pendingLanes & -62914561;
      0 < n;
    ) {
      var i = 31 - sl(n),
        c = 1 << i,
        f = u[i];
      (f === -1
        ? ((c & a) === 0 || (c & e) !== 0) && (u[i] = Um(c, l))
        : f <= l && (t.expiredLanes |= c),
        (n &= ~c));
    }
    if (
      ((l = St),
      (a = P),
      (a = vn(
        t,
        t === l ? a : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (e = t.callbackNode),
      a === 0 ||
        (t === l && (dt === 2 || dt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        e !== null && e !== null && Ki(e),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((a & 3) === 0 || du(t, a)) {
      if (((l = a & -a), l === t.callbackPriority)) return l;
      switch ((e !== null && Ki(e), Fi(a))) {
        case 2:
        case 8:
          a = js;
          break;
        case 32:
          a = rn;
          break;
        case 268435456:
          a = qs;
          break;
        default:
          a = rn;
      }
      return (
        (e = e0.bind(null, t)),
        (a = Zi(a, e)),
        (t.callbackPriority = l),
        (t.callbackNode = a),
        l
      );
    }
    return (
      e !== null && e !== null && Ki(e),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function e0(t, l) {
    if (At !== 0 && At !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var a = t.callbackNode;
    if (Oi() && t.callbackNode !== a) return null;
    var e = P;
    return (
      (e = vn(
        t,
        t === St ? e : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      e === 0
        ? null
        : (Ld(t, e, l),
          a0(t, cl()),
          t.callbackNode != null && t.callbackNode === a
            ? e0.bind(null, t)
            : null)
    );
  }
  function u0(t, l) {
    if (Oi()) return null;
    Ld(t, l, !0);
  }
  function hv() {
    pv(function () {
      (ft & 6) !== 0 ? Zi(xs, mv) : l0();
    });
  }
  function Kf() {
    if (Qa === 0) {
      var t = ce;
      (t === 0 && ((t = dn), (dn <<= 1), (dn & 261888) === 0 && (dn = 256)),
        (Qa = t));
    }
    return Qa;
  }
  function n0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : En(t);
  }
  function vv(t, l, a, e, u) {
    if (l === "submit" && a && a.stateNode === u) {
      var n = n0((u[kt] || null).action),
        i = e.submitter;
      i &&
        ((l = (l = i[kt] || null)
          ? n0(l.formAction)
          : i.getAttribute("formAction")),
        l !== null && ((n = l), (i = null)));
      var c = new An("action", "action", null, e, u);
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (e.defaultPrevented) {
                if (Qa !== 0) {
                  var f = new FormData(u, i);
                  kc(
                    a,
                    { pending: !0, data: f, method: u.method, action: n },
                    null,
                    f,
                  );
                }
              } else
                typeof n == "function" &&
                  (c.preventDefault(),
                  (f = new FormData(u, i)),
                  kc(
                    a,
                    { pending: !0, data: f, method: u.method, action: n },
                    n,
                    f,
                  ));
            },
            currentTarget: u,
          },
        ],
      });
    }
  }
  for (var wf = 0; wf < yc.length; wf++) {
    var Jf = yc[wf],
      yv = Jf.toLowerCase(),
      gv = Jf[0].toUpperCase() + Jf.slice(1);
    Cl(yv, "on" + gv);
  }
  (Cl(Uo, "onAnimationEnd"),
    Cl(Co, "onAnimationIteration"),
    Cl(Ho, "onAnimationStart"),
    Cl("dblclick", "onDoubleClick"),
    Cl("focusin", "onFocus"),
    Cl("focusout", "onBlur"),
    Cl(_h, "onTransitionRun"),
    Cl(ph, "onTransitionStart"),
    Cl(Mh, "onTransitionCancel"),
    Cl(xo, "onTransitionEnd"),
    Ae("onMouseEnter", ["mouseout", "mouseover"]),
    Ae("onMouseLeave", ["mouseout", "mouseover"]),
    Ae("onPointerEnter", ["pointerout", "pointerover"]),
    Ae("onPointerLeave", ["pointerout", "pointerover"]),
    ka(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    ka(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    ka("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    ka(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    ka(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    ka(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Fu =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Sv = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Fu),
    );
  function i0(t, l) {
    l = (l & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var e = t[a],
        u = e.event;
      e = e.listeners;
      t: {
        var n = void 0;
        if (l)
          for (var i = e.length - 1; 0 <= i; i--) {
            var c = e[i],
              f = c.instance,
              v = c.currentTarget;
            if (((c = c.listener), f !== n && u.isPropagationStopped()))
              break t;
            ((n = c), (u.currentTarget = v));
            try {
              n(u);
            } catch (b) {
              pn(b);
            }
            ((u.currentTarget = null), (n = f));
          }
        else
          for (i = 0; i < e.length; i++) {
            if (
              ((c = e[i]),
              (f = c.instance),
              (v = c.currentTarget),
              (c = c.listener),
              f !== n && u.isPropagationStopped())
            )
              break t;
            ((n = c), (u.currentTarget = v));
            try {
              n(u);
            } catch (b) {
              pn(b);
            }
            ((u.currentTarget = null), (n = f));
          }
      }
    }
  }
  function k(t, l) {
    var a = l[Zs];
    a === void 0 && (a = l[Zs] = new Set());
    var e = t + "__bubble";
    a.has(e) || (c0(l, t, 2, !1), a.add(e));
  }
  function Ff(t, l, a) {
    var e = 0;
    (l && (e |= 4), c0(a, t, e, l));
  }
  var Ni = "_reactListening" + Math.random().toString(36).slice(2);
  function Wf(t) {
    if (!t[Ni]) {
      ((t[Ni] = !0),
        Js.forEach(function (a) {
          a !== "selectionchange" && (Sv.has(a) || Ff(a, !1, t), Ff(a, !0, t));
        }));
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[Ni] || ((l[Ni] = !0), Ff("selectionchange", !1, l));
    }
  }
  function c0(t, l, a, e) {
    switch ($0(l)) {
      case 2:
        var u = oy;
        break;
      case 8:
        u = ry;
        break;
      default:
        u = vs;
    }
    ((a = u.bind(null, l, a, t)),
      (u = void 0),
      !ac ||
        (l !== "touchstart" && l !== "touchmove" && l !== "wheel") ||
        (u = !0),
      e
        ? u !== void 0
          ? t.addEventListener(l, a, { capture: !0, passive: u })
          : t.addEventListener(l, a, !0)
        : u !== void 0
          ? t.addEventListener(l, a, { passive: u })
          : t.addEventListener(l, a, !1));
  }
  function $f(t, l, a, e, u) {
    var n = e;
    if ((l & 1) === 0 && (l & 2) === 0 && e !== null)
      t: for (;;) {
        if (e === null) return;
        var i = e.tag;
        if (i === 3 || i === 4) {
          var c = e.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = e.return; i !== null;) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null;) {
            if (((i = Ia(c)), i === null)) return;
            if (((f = i.tag), f === 5 || f === 6 || f === 26 || f === 27)) {
              e = n = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        e = e.return;
      }
    io(function () {
      var v = n,
        b = tc(a),
        O = [];
      t: {
        var m = jo.get(t);
        if (m !== void 0) {
          var T = An,
            D = t;
          switch (t) {
            case "keypress":
              if (zn(a) === 0) break t;
            case "keydown":
            case "keyup":
              T = ah;
              break;
            case "focusin":
              ((D = "focus"), (T = ic));
              break;
            case "focusout":
              ((D = "blur"), (T = ic));
              break;
            case "beforeblur":
            case "afterblur":
              T = ic;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              T = so;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = Zm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = ch;
              break;
            case Uo:
            case Co:
            case Ho:
              T = Jm;
              break;
            case xo:
              T = sh;
              break;
            case "scroll":
            case "scrollend":
              T = Lm;
              break;
            case "wheel":
              T = rh;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = Wm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = ro;
              break;
            case "submit":
              T = nh;
              break;
            case "toggle":
            case "beforetoggle":
              T = mh;
          }
          var C = (l & 4) !== 0,
            J = !C && (t === "scroll" || t === "scrollend"),
            h = C ? (m !== null ? m + "Capture" : null) : m;
          C = [];
          for (var o = v, S; o !== null;) {
            var z = o;
            if (
              ((S = z.stateNode),
              (z = z.tag),
              (z !== 5 && z !== 26 && z !== 27) ||
                S === null ||
                h === null ||
                ((z = yu(o, h)), z != null && C.push(Wu(o, z, S))),
              J)
            )
              break;
            o = o.return;
          }
          0 < C.length &&
            ((m = new T(m, D, null, a, b)), O.push({ event: m, listeners: C }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (
            ((T = t === "mouseover" || t === "pointerover"),
            (m = t === "mouseout" || t === "pointerout"),
            T &&
              a !== Pi &&
              (D = a.relatedTarget || a.fromElement) &&
              (Ia(D) || D[be]))
          )
            break t;
          (m || T) &&
            ((D =
              b.window === b
                ? b
                : (T = b.ownerDocument)
                  ? T.defaultView || T.parentWindow
                  : window),
            m
              ? ((T = a.relatedTarget || a.toElement),
                (m = v),
                (T = T ? Ia(T) : null),
                T !== null &&
                  ((J = j(T)),
                  (C = T.tag),
                  T !== J || (C !== 5 && C !== 27 && C !== 6)) &&
                  (T = null))
              : ((m = null), (T = v)),
            m !== T &&
              ((C = so),
              (z = "onMouseLeave"),
              (h = "onMouseEnter"),
              (o = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((C = ro),
                (z = "onPointerLeave"),
                (h = "onPointerEnter"),
                (o = "pointer")),
              (J = m == null ? D : vu(m)),
              (S = T == null ? D : vu(T)),
              (D = new C(z, o + "leave", m, a, b)),
              (D.target = J),
              (D.relatedTarget = S),
              (z = null),
              Ia(b) === v &&
                ((C = new C(h, o + "enter", T, a, b)),
                (C.target = S),
                (C.relatedTarget = J),
                (z = C)),
              (J = z),
              (C = m && T ? nl(m, T, Tv) : null),
              m !== null && f0(O, D, m, C, !1),
              T !== null && J !== null && f0(O, J, T, C, !0)));
        }
        t: {
          if (
            ((m = v ? vu(v) : window),
            (T = m.nodeName && m.nodeName.toLowerCase()),
            T === "select" || (T === "input" && m.type === "file"))
          )
            var U = Eo;
          else if (So(m))
            if (bo) U = Oh;
            else {
              U = bh;
              var tt = Eh;
            }
          else
            ((T = m.nodeName),
              !T ||
              T.toLowerCase() !== "input" ||
              (m.type !== "checkbox" && m.type !== "radio")
                ? v && ki(v.elementType) && (U = Eo)
                : (U = zh));
          if (U && (U = U(t, v))) {
            To(O, U, a, b);
            break t;
          }
          tt && tt(t, m, v);
        }
        switch (((tt = v ? vu(v) : window), t)) {
          case "focusin":
            (So(tt) || tt.contentEditable === "true") &&
              ((Re = tt), (mc = v), (Au = null));
            break;
          case "focusout":
            Au = mc = Re = null;
            break;
          case "mousedown":
            hc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((hc = !1), Do(O, a, b));
            break;
          case "selectionchange":
            if (Nh) break;
          case "keydown":
          case "keyup":
            Do(O, a, b);
        }
        var x;
        if (fc)
          t: {
            switch (t) {
              case "compositionstart":
                var G = "onCompositionStart";
                break t;
              case "compositionend":
                G = "onCompositionEnd";
                break t;
              case "compositionupdate":
                G = "onCompositionUpdate";
                break t;
            }
            G = void 0;
          }
        else
          De
            ? yo(t, a) && (G = "onCompositionEnd")
            : t === "keydown" &&
              a.keyCode === 229 &&
              (G = "onCompositionStart");
        (G &&
          (mo &&
            a.locale !== "ko" &&
            (De || G !== "onCompositionStart"
              ? G === "onCompositionEnd" && De && (x = co())
              : ((ba = b),
                (ec = "value" in ba ? ba.value : ba.textContent),
                (De = !0))),
          (tt = _i(v, G)),
          0 < tt.length &&
            ((G = new oo(G, t, null, a, b)),
            O.push({ event: G, listeners: tt }),
            x ? (G.data = x) : ((x = go(a)), x !== null && (G.data = x)))),
          (x = vh ? yh(t, a) : gh(t, a)) &&
            ((G = _i(v, "onBeforeInput")),
            0 < G.length &&
              ((tt = new oo("onBeforeInput", "beforeinput", null, a, b)),
              O.push({ event: tt, listeners: G }),
              (tt.data = x))),
          vv(O, t, v, a, b));
      }
      i0(O, l);
    });
  }
  function Wu(t, l, a) {
    return { instance: t, listener: l, currentTarget: a };
  }
  function _i(t, l) {
    for (var a = l + "Capture", e = []; t !== null;) {
      var u = t,
        n = u.stateNode;
      if (
        ((u = u.tag),
        (u !== 5 && u !== 26 && u !== 27) ||
          n === null ||
          ((u = yu(t, a)),
          u != null && e.unshift(Wu(t, u, n)),
          (u = yu(t, l)),
          u != null && e.push(Wu(t, u, n))),
        t.tag === 3)
      )
        return e;
      t = t.return;
    }
    return [];
  }
  function Tv(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function f0(t, l, a, e, u) {
    for (var n = l._reactName, i = []; a !== null && a !== e;) {
      var c = a,
        f = c.alternate,
        v = c.stateNode;
      if (((c = c.tag), f !== null && f === e)) break;
      ((c !== 5 && c !== 26 && c !== 27) ||
        v === null ||
        ((f = v),
        u
          ? ((v = yu(a, n)), v != null && i.unshift(Wu(a, v, f)))
          : u || ((v = yu(a, n)), v != null && i.push(Wu(a, v, f)))),
        (a = a.return));
    }
    i.length !== 0 && t.push({ event: l, listeners: i });
  }
  var Ev = /\r\n?/g,
    bv = /\u0000|\uFFFD/g;
  function s0(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        Ev,
        `
`,
      )
      .replace(bv, "");
  }
  function o0(t, l) {
    return ((l = s0(l)), s0(t) === l);
  }
  function ht(t, l, a, e, u, n) {
    switch (a) {
      case "children":
        if (typeof e == "string")
          l === "body" || (l === "textarea" && e === "") || _e(t, e);
        else if (typeof e == "number" || typeof e == "bigint")
          l !== "body" && _e(t, "" + e);
        else return;
        break;
      case "className":
        Tn(t, "class", e);
        break;
      case "tabIndex":
        Tn(t, "tabindex", e);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Tn(t, a, e);
        break;
      case "style":
        uo(t, e, n);
        return;
      case "data":
        if (l !== "object") {
          Tn(t, "data", e);
          break;
        }
      case "src":
      case "href":
        if (e === "" && (l !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (
          e == null ||
          typeof e == "function" ||
          typeof e == "symbol" ||
          typeof e == "boolean"
        ) {
          t.removeAttribute(a);
          break;
        }
        ((e = En(e)), t.setAttribute(a, e));
        break;
      case "action":
      case "formAction":
        if (typeof e == "function") {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof n == "function" &&
            (a === "formAction"
              ? (l !== "input" && ht(t, l, "name", u.name, u, null),
                ht(t, l, "formEncType", u.formEncType, u, null),
                ht(t, l, "formMethod", u.formMethod, u, null),
                ht(t, l, "formTarget", u.formTarget, u, null))
              : (ht(t, l, "encType", u.encType, u, null),
                ht(t, l, "method", u.method, u, null),
                ht(t, l, "target", u.target, u, null)));
        if (e == null || typeof e == "symbol" || typeof e == "boolean") {
          t.removeAttribute(a);
          break;
        }
        ((e = En(e)), t.setAttribute(a, e));
        break;
      case "onClick":
        e != null && (t.onclick = Vl);
        return;
      case "onScroll":
        e != null && k("scroll", t);
        return;
      case "onScrollEnd":
        e != null && k("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e)) throw Error(s(61));
          if (((a = e.__html), a != null)) {
            if (u.children != null) throw Error(s(60));
            n?.__html !== a && (t.innerHTML = a);
          }
        }
        break;
      case "multiple":
        t.multiple = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "muted":
        t.muted = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          e == null ||
          typeof e == "function" ||
          typeof e == "boolean" ||
          typeof e == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((a = En(e)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        e != null && typeof e != "function" && typeof e != "symbol"
          ? t.setAttribute(a, e)
          : t.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        e && typeof e != "function" && typeof e != "symbol"
          ? t.setAttribute(a, "")
          : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        e === !0
          ? t.setAttribute(a, "")
          : e !== !1 &&
              e != null &&
              typeof e != "function" &&
              typeof e != "symbol"
            ? t.setAttribute(a, e)
            : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        e != null &&
        typeof e != "function" &&
        typeof e != "symbol" &&
        !isNaN(e) &&
        1 <= e
          ? t.setAttribute(a, e)
          : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        e == null || typeof e == "function" || typeof e == "symbol" || isNaN(e)
          ? t.removeAttribute(a)
          : t.setAttribute(a, e);
        break;
      case "popover":
        (k("beforetoggle", t), k("toggle", t), Sn(t, "popover", e));
        break;
      case "xlinkActuate":
        ea(t, "http://www.w3.org/1999/xlink", "xlink:actuate", e);
        break;
      case "xlinkArcrole":
        ea(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", e);
        break;
      case "xlinkRole":
        ea(t, "http://www.w3.org/1999/xlink", "xlink:role", e);
        break;
      case "xlinkShow":
        ea(t, "http://www.w3.org/1999/xlink", "xlink:show", e);
        break;
      case "xlinkTitle":
        ea(t, "http://www.w3.org/1999/xlink", "xlink:title", e);
        break;
      case "xlinkType":
        ea(t, "http://www.w3.org/1999/xlink", "xlink:type", e);
        break;
      case "xmlBase":
        ea(t, "http://www.w3.org/XML/1998/namespace", "xml:base", e);
        break;
      case "xmlLang":
        ea(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", e);
        break;
      case "xmlSpace":
        ea(t, "http://www.w3.org/XML/1998/namespace", "xml:space", e);
        break;
      case "is":
        Sn(t, "is", e);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (
          !(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")
        )
          ((a = Qm.get(a) || a), Sn(t, a, e));
        else return;
    }
    ut = !0;
  }
  function If(t, l, a, e, u, n) {
    switch (a) {
      case "style":
        uo(t, e, n);
        return;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e)) throw Error(s(61));
          if (((a = e.__html), a != null)) {
            if (u.children != null) throw Error(s(60));
            n?.__html !== a && (t.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof e == "string") _e(t, e);
        else if (typeof e == "number" || typeof e == "bigint") _e(t, "" + e);
        else return;
        break;
      case "onScroll":
        e != null && k("scroll", t);
        return;
      case "onScrollEnd":
        e != null && k("scrollend", t);
        return;
      case "onClick":
        e != null && (t.onclick = Vl);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Fs.hasOwnProperty(a))
          t: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((u = a.endsWith("Capture")),
              (n = a.slice(2, u ? a.length - 7 : void 0)),
              (l = t[kt] || null),
              (l = l != null ? l[a] : null),
              typeof l == "function" && t.removeEventListener(n, l, u),
              typeof e == "function")
            ) {
              (typeof l != "function" &&
                l !== null &&
                (a in t
                  ? (t[a] = null)
                  : t.hasAttribute(a) && t.removeAttribute(a)),
                t.addEventListener(n, e, u));
              break t;
            }
            ((ut = !0),
              a in t
                ? (t[a] = e)
                : e === !0
                  ? t.setAttribute(a, "")
                  : Sn(t, a, e));
          }
        return;
    }
    ut = !0;
  }
  function Kt(t, l, a) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (k("error", t), k("load", t));
        var e = !1,
          u = !1,
          n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var i = a[n];
            if (i != null)
              switch (n) {
                case "src":
                  e = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, l));
                default:
                  ht(t, l, n, i, a, null);
              }
          }
        (u && ht(t, l, "srcSet", a.srcSet, a, null),
          e && ht(t, l, "src", a.src, a, null));
        return;
      case "input":
        k("invalid", t);
        var c = (n = i = u = null),
          f = null,
          v = null;
        for (e in a)
          if (a.hasOwnProperty(e)) {
            var b = a[e];
            if (b != null)
              switch (e) {
                case "name":
                  u = b;
                  break;
                case "type":
                  i = b;
                  break;
                case "checked":
                  f = b;
                  break;
                case "defaultChecked":
                  v = b;
                  break;
                case "value":
                  n = b;
                  break;
                case "defaultValue":
                  c = b;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null) throw Error(s(137, l));
                  break;
                default:
                  ht(t, l, e, b, a, null);
              }
          }
        to(t, n, c, f, v, i, u, !1);
        return;
      case "select":
        (k("invalid", t), (e = i = n = null));
        for (u in a)
          if (a.hasOwnProperty(u) && ((c = a[u]), c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                e = c;
              default:
                ht(t, l, u, c, a, null);
            }
        ((l = n),
          (a = i),
          (t.multiple = !!e),
          l != null ? Ne(t, !!e, l, !1) : a != null && Ne(t, !!e, a, !0));
        return;
      case "textarea":
        (k("invalid", t), (n = u = e = null));
        for (i in a)
          if (a.hasOwnProperty(i) && ((c = a[i]), c != null))
            switch (i) {
              case "value":
                e = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(s(91));
                break;
              default:
                ht(t, l, i, c, a, null);
            }
        ao(t, e, u, n);
        return;
      case "option":
        for (f in a)
          a.hasOwnProperty(f) &&
            ((e = a[f]), e != null) &&
            (f === "selected"
              ? (t.selected =
                  e && typeof e != "function" && typeof e != "symbol")
              : ht(t, l, f, e, a, null));
        return;
      case "dialog":
        (k("beforetoggle", t), k("toggle", t), k("cancel", t), k("close", t));
        break;
      case "iframe":
      case "object":
        k("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Fu.length; e++) k(Fu[e], t);
        break;
      case "image":
        (k("error", t), k("load", t));
        break;
      case "details":
        k("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (k("error", t), k("load", t));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (v in a)
          if (a.hasOwnProperty(v) && ((e = a[v]), e != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, l));
              default:
                ht(t, l, v, e, a, null);
            }
        return;
      default:
        if (ki(l)) {
          for (b in a)
            a.hasOwnProperty(b) &&
              ((e = a[b]), e !== void 0 && If(t, l, b, e, a, void 0));
          return;
        }
    }
    for (c in a)
      a.hasOwnProperty(c) && ((e = a[c]), e != null && ht(t, l, c, e, a, null));
  }
  var zv = {};
  function Ov(t, l, a, e) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null,
          n = null,
          i = null,
          c = null,
          f = null,
          v = null,
          b = null;
        for (T in a) {
          var O = a[T];
          if (a.hasOwnProperty(T) && O != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = O;
              default:
                e.hasOwnProperty(T) || ht(t, l, T, null, e, O);
            }
        }
        for (var m in e) {
          var T = e[m];
          if (((O = a[m]), e.hasOwnProperty(m) && (T != null || O != null)))
            switch (m) {
              case "type":
                (T !== O && (ut = !0), (n = T));
                break;
              case "name":
                (T !== O && (ut = !0), (u = T));
                break;
              case "checked":
                (T !== O && (ut = !0), (v = T));
                break;
              case "defaultChecked":
                (T !== O && (ut = !0), (b = T));
                break;
              case "value":
                (T !== O && (ut = !0), (i = T));
                break;
              case "defaultValue":
                (T !== O && (ut = !0), (c = T));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null) throw Error(s(137, l));
                break;
              default:
                T !== O && ht(t, l, m, T, e, O);
            }
        }
        $i(t, i, c, f, v, b, n, u);
        return;
      case "select":
        T = i = c = m = null;
        for (n in a)
          if (((f = a[n]), a.hasOwnProperty(n) && f != null))
            switch (n) {
              case "value":
                break;
              case "multiple":
                T = f;
              default:
                e.hasOwnProperty(n) || ht(t, l, n, null, e, f);
            }
        for (u in e)
          if (
            ((n = e[u]),
            (f = a[u]),
            e.hasOwnProperty(u) && (n != null || f != null))
          )
            switch (u) {
              case "value":
                (n !== f && (ut = !0), (m = n));
                break;
              case "defaultValue":
                (n !== f && (ut = !0), (c = n));
                break;
              case "multiple":
                (n !== f && (ut = !0), (i = n));
              default:
                n !== f && ht(t, l, u, n, e, f);
            }
        ((l = c),
          (a = i),
          (e = T),
          m != null
            ? Ne(t, !!a, m, !1)
            : !!e != !!a &&
              (l != null ? Ne(t, !!a, l, !0) : Ne(t, !!a, a ? [] : "", !1)));
        return;
      case "textarea":
        T = m = null;
        for (c in a)
          if (
            ((u = a[c]),
            a.hasOwnProperty(c) && u != null && !e.hasOwnProperty(c))
          )
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                ht(t, l, c, null, e, u);
            }
        for (i in e)
          if (
            ((u = e[i]),
            (n = a[i]),
            e.hasOwnProperty(i) && (u != null || n != null))
          )
            switch (i) {
              case "value":
                (u !== n && (ut = !0), (m = u));
                break;
              case "defaultValue":
                (u !== n && (ut = !0), (T = u));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(s(91));
                break;
              default:
                u !== n && ht(t, l, i, u, e, n);
            }
        lo(t, m, T);
        return;
      case "option":
        for (var D in a)
          ((m = a[D]),
            a.hasOwnProperty(D) &&
              m != null &&
              !e.hasOwnProperty(D) &&
              (D === "selected" ? (t.selected = !1) : ht(t, l, D, null, e, m)));
        for (f in e)
          ((m = e[f]),
            (T = a[f]),
            e.hasOwnProperty(f) &&
              m !== T &&
              (m != null || T != null) &&
              (f === "selected"
                ? (m !== T && (ut = !0),
                  (t.selected =
                    m && typeof m != "function" && typeof m != "symbol"))
                : ht(t, l, f, m, e, T)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var C in a)
          ((m = a[C]),
            a.hasOwnProperty(C) &&
              m != null &&
              !e.hasOwnProperty(C) &&
              ht(t, l, C, null, e, m));
        for (v in e)
          if (
            ((m = e[v]),
            (T = a[v]),
            e.hasOwnProperty(v) && m !== T && (m != null || T != null))
          )
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(s(137, l));
                break;
              default:
                ht(t, l, v, m, e, T);
            }
        return;
      default:
        if (ki(l)) {
          for (var J in a)
            ((m = a[J]),
              a.hasOwnProperty(J) &&
                m !== void 0 &&
                !e.hasOwnProperty(J) &&
                If(t, l, J, void 0, e, m));
          for (b in e)
            ((m = e[b]),
              (T = a[b]),
              !e.hasOwnProperty(b) ||
                m === T ||
                (m === void 0 && T === void 0) ||
                If(t, l, b, m, e, T));
          return;
        }
    }
    for (var h in a)
      ((m = a[h]),
        a.hasOwnProperty(h) &&
          m != null &&
          !e.hasOwnProperty(h) &&
          ht(t, l, h, null, e, m));
    for (O in e)
      ((m = e[O]),
        (T = a[O]),
        !e.hasOwnProperty(O) ||
          m === T ||
          (m == null && T == null) ||
          ht(t, l, O, m, e, T));
  }
  function r0(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Av() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, l = 0, a = performance.getEntriesByType("resource"), e = 0;
        e < a.length;
        e++
      ) {
        var u = a[e],
          n = u.transferSize,
          i = u.initiatorType,
          c = u.duration;
        if (n && c && r0(i)) {
          for (i = 0, c = u.responseEnd, e += 1; e < a.length; e++) {
            var f = a[e],
              v = f.startTime;
            if (v > c) break;
            var b = f.transferSize,
              O = f.initiatorType;
            b &&
              r0(O) &&
              ((f = f.responseEnd), (i += b * (f < c ? 1 : (c - v) / (f - v))));
          }
          if ((--e, (l += (8 * (n + i)) / (u.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var kf = null,
    Pf = null;
  function $u(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function d0(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function m0(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function h0(t, l, a, e) {
    return (
      (a = $u(a).createElement(t)),
      (a[Qt] = e),
      (a[kt] = l),
      Kt(a, t, l),
      xt(a),
      a
    );
  }
  function ts(t, l) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof l.children == "string" ||
      typeof l.children == "number" ||
      typeof l.children == "bigint" ||
      (typeof l.dangerouslySetInnerHTML == "object" &&
        l.dangerouslySetInnerHTML !== null &&
        l.dangerouslySetInnerHTML.__html != null)
    );
  }
  var ls = null;
  function Nv() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === ls
        ? !1
        : ((ls = t), !0)
      : ((ls = null), !1);
  }
  var as = typeof setTimeout == "function" ? setTimeout : void 0,
    _v = typeof clearTimeout == "function" ? clearTimeout : void 0,
    v0 = typeof Promise == "function" ? Promise : void 0,
    y0 =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : as,
    pv =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof v0 < "u"
          ? function (t) {
              return v0.resolve(null).then(t).catch(Mv);
            }
          : as;
  function Mv(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Xa(t) {
    return t === "head";
  }
  function g0(t, l) {
    var a = l,
      e = 0;
    do {
      var u = a.nextSibling;
      if ((t.removeChild(a), u && u.nodeType === 8))
        if (((a = u.data), a === "/$" || a === "/&")) {
          if (e === 0) {
            (t.removeChild(u), su(l));
            return;
          }
          e--;
        } else if (
          a === "$" ||
          a === "$?" ||
          a === "$~" ||
          a === "$!" ||
          a === "&"
        )
          e++;
        else if (a === "html") os(t.ownerDocument.documentElement);
        else if (a === "head") {
          ((a = t.ownerDocument.head), os(a));
          for (var n = a.firstChild; n;) {
            var i = n.nextSibling,
              c = n.nodeName;
            (n[hu] ||
              c === "SCRIPT" ||
              c === "STYLE" ||
              (c === "LINK" && n.rel.toLowerCase() === "stylesheet") ||
              a.removeChild(n),
              (n = i));
          }
        } else a === "body" && os(t.ownerDocument.body);
      a = u;
    } while (a);
    su(l);
  }
  function S0(t, l) {
    var a = t;
    t = 0;
    do {
      var e = a.nextSibling;
      if (
        (a.nodeType === 1
          ? l
            ? ((a._stashedDisplay = a.style.display),
              (a.style.display = "none"))
            : ((a.style.display = a._stashedDisplay || ""),
              a.getAttribute("style") === "" && a.removeAttribute("style"))
          : a.nodeType === 3 &&
            (l
              ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
              : (a.nodeValue = a._stashedText || "")),
        e && e.nodeType === 8)
      )
        if (((a = e.data), a === "/$")) {
          if (t === 0) break;
          t--;
        } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || t++;
      a = e;
    } while (a);
  }
  function T0(t, l, a) {
    if (
      ((l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l),
      (t.style.viewTransitionName = l),
      a != null && (t.style.viewTransitionClass = a),
      (a = getComputedStyle(t)),
      a.display === "inline")
    ) {
      if (((l = t.getClientRects()), l.length === 1)) var e = 1;
      else
        for (var u = (e = 0); u < l.length; u++) {
          var n = l[u];
          0 < n.width && 0 < n.height && e++;
        }
      e === 1 &&
        ((t = t.style),
        (t.display = l.length === 1 ? "inline-block" : "block"),
        (t.marginTop = "-" + a.paddingTop),
        (t.marginBottom = "-" + a.paddingBottom));
    }
  }
  function E0(t, l) {
    ((t = t.style), (l = l.style));
    var a =
      l != null
        ? l.hasOwnProperty("viewTransitionName")
          ? l.viewTransitionName
          : l.hasOwnProperty("view-transition-name")
            ? l["view-transition-name"]
            : null
        : null;
    ((t.viewTransitionName =
      a == null || typeof a == "boolean" ? "" : ("" + a).trim()),
      (a =
        l != null
          ? l.hasOwnProperty("viewTransitionClass")
            ? l.viewTransitionClass
            : l.hasOwnProperty("view-transition-class")
              ? l["view-transition-class"]
              : null
          : null),
      (t.viewTransitionClass =
        a == null || typeof a == "boolean" ? "" : ("" + a).trim()),
      t.display === "inline-block" &&
        (l == null
          ? (t.display = t.margin = "")
          : ((a = l.display),
            (t.display = a == null || typeof a == "boolean" ? "" : a),
            (a = l.margin),
            a != null
              ? (t.margin = a)
              : ((a = l.hasOwnProperty("marginTop")
                  ? l.marginTop
                  : l["margin-top"]),
                (t.marginTop = a == null || typeof a == "boolean" ? "" : a),
                (l = l.hasOwnProperty("marginBottom")
                  ? l.marginBottom
                  : l["margin-bottom"]),
                (t.marginBottom =
                  l == null || typeof l == "boolean" ? "" : l)))));
  }
  function Dv(t, l, a) {
    return (
      (a = a.ownerDocument.defaultView),
      {
        rect: t,
        abs: l.position === "absolute" || l.position === "fixed",
        clip:
          l.clipPath !== "none" ||
          l.overflow !== "visible" ||
          l.filter !== "none" ||
          l.mask !== "none" ||
          l.mask !== "none" ||
          l.borderRadius !== "0px",
        view:
          0 <= t.bottom &&
          0 <= t.right &&
          t.top <= a.innerHeight &&
          t.left <= a.innerWidth,
      }
    );
  }
  function es(t) {
    var l = t.getBoundingClientRect(),
      a = getComputedStyle(t);
    return Dv(l, a, t);
  }
  function Rv(t) {
    return t.documentElement.clientHeight;
  }
  function Uv(t) {
    (this.addEventListener("load", t), this.addEventListener("error", t));
  }
  function Cv(t, l, a, e, u, n, i, c, f) {
    var v = l.nodeType === 9 ? l : l.ownerDocument;
    try {
      var b = v.startViewTransition({
        update: function () {
          var m = v.defaultView,
            T = m.navigation && m.navigation.transition,
            D = v.fonts.status;
          e();
          var C = [];
          if (
            (D === "loaded" &&
              (Rv(v), v.fonts.status === "loading" && C.push(v.fonts.ready)),
            (D = C.length),
            t !== null)
          )
            for (var J = t.suspenseyImages, h = 0, o = 0; o < J.length; o++) {
              var S = J[o];
              if (!S.complete) {
                var z = S.getBoundingClientRect();
                if (
                  0 < z.bottom &&
                  0 < z.right &&
                  z.top < m.innerHeight &&
                  z.left < m.innerWidth
                ) {
                  if (((h += X0(S)), h > Di)) {
                    C.length = D;
                    break;
                  }
                  ((S = new Promise(Uv.bind(S))), C.push(S));
                }
              }
            }
          if (0 < C.length)
            return (
              (m = Promise.race([
                Promise.all(C),
                new Promise(function (U) {
                  return setTimeout(U, 500);
                }),
              ]).then(u, u)),
              (T ? Promise.allSettled([T.finished, m]) : m).then(n, n)
            );
          if ((u(), T)) return T.finished.then(n, n);
          n();
        },
        types: a,
      });
      v.__reactViewTransition = b;
      var O = [];
      return (
        b.ready.then(
          function () {
            for (
              var m = v.documentElement.getAnimations({ subtree: !0 }), T = 0;
              T < m.length;
              T++
            ) {
              var D = m[T],
                C = D.effect,
                J = C.pseudoElement;
              if (J != null && J.startsWith("::view-transition")) {
                (O.push(D), (D = C.getKeyframes()));
                for (var h = (J = void 0), o = !0, S = 0; S < D.length; S++) {
                  var z = D[S],
                    U = z.width;
                  if (J === void 0) J = U;
                  else if (J !== U) {
                    o = !1;
                    break;
                  }
                  if (((U = z.height), h === void 0)) h = U;
                  else if (h !== U) {
                    o = !1;
                    break;
                  }
                  (delete z.width,
                    delete z.height,
                    z.transform === "none" && delete z.transform);
                }
                o &&
                  J !== void 0 &&
                  h !== void 0 &&
                  (C.setKeyframes(D),
                  (o = getComputedStyle(C.target, C.pseudoElement)),
                  o.width !== J || o.height !== h) &&
                  ((o = D[0]),
                  (o.width = J),
                  (o.height = h),
                  (o = D[D.length - 1]),
                  (o.width = J),
                  (o.height = h),
                  C.setKeyframes(D));
              }
            }
            i();
          },
          function (m) {
            v.__reactViewTransition === b && (v.__reactViewTransition = null);
            try {
              (typeof m == "object" &&
                m !== null &&
                m.name === "InvalidStateError" &&
                (m.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  m.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  m.message ===
                    "Skipping view transition because viewport size changed." ||
                  m.message ===
                    "Transition was aborted because of invalid state") &&
                (m = null),
                m !== null && f(m));
            } finally {
              (e(), u(), i());
            }
          },
        ),
        b.finished.finally(function () {
          for (var m = 0; m < O.length; m++) O[m].cancel();
          (v.__reactViewTransition === b && (v.__reactViewTransition = null),
            c());
        }),
        b
      );
    } catch {
      return (e(), u(), i(), null);
    }
  }
  function Se(t, l) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + t + "(" + l + ")"));
  }
  ((Se.prototype.animate = function (t, l) {
    return (
      (l = typeof l == "number" ? { duration: l } : $({}, l)),
      (l.pseudoElement = this._selector),
      this._scope.animate(t, l)
    );
  }),
    (Se.prototype.getAnimations = function () {
      for (
        var t = this._scope,
          l = this._selector,
          a = t.getAnimations({ subtree: !0 }),
          e = [],
          u = 0;
        u < a.length;
        u++
      ) {
        var n = a[u].effect;
        n !== null && n.target === t && n.pseudoElement === l && e.push(a[u]);
      }
      return e;
    }),
    (Se.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    }));
  function b0(t) {
    return {
      name: t,
      group: new Se("group", t),
      imagePair: new Se("image-pair", t),
      old: new Se("old", t),
      new: new Se("new", t),
    };
  }
  function gl(t) {
    ((this._fragmentFiber = t),
      (this._observers = this._eventListeners = null));
  }
  gl.prototype.addEventListener = function (t, l, a) {
    var e = null,
      u = null;
    if (!(
      a != null &&
      typeof a != "boolean" &&
      ((e = a.signal || null), e !== null && e.aborted)
    )) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (O0(n, t, l, a) === -1) {
        var i = this,
          c = l;
        (a != null &&
          typeof a != "boolean" &&
          a.once === !0 &&
          (c = function (f) {
            (i.removeEventListener(t, l, a),
              typeof l == "function" ? l.call(this, f) : l.handleEvent(f));
          }),
          e !== null &&
            ((u = i.removeEventListener.bind(i, t, l, a)),
            e.addEventListener("abort", u, { once: !0 }),
            (u = e.removeEventListener.bind(e, "abort", u))),
          (e = eu(a)),
          n.push({
            type: t,
            listener: l,
            optionsOrUseCapture: a,
            attachedListener: c,
            cleanup: u,
          }),
          y(this._fragmentFiber.child, !1, Hv, t, c, e));
      }
      this._eventListeners = n;
    }
  };
  function Hv(t, l, a, e) {
    return (rt(t).addEventListener(l, a, e), !1);
  }
  gl.prototype.removeEventListener = function (t, l, a) {
    var e = this._eventListeners;
    if (e !== null && ((l = O0(e, t, l, a)), l !== -1)) {
      var u = e[l];
      a = u.attachedListener;
      var n = u.cleanup;
      ((u = eu(u.optionsOrUseCapture)),
        y(this._fragmentFiber.child, !1, xv, t, a, u),
        e.splice(l, 1),
        n !== null && n());
    }
  };
  function xv(t, l, a, e) {
    return (rt(t).removeEventListener(l, a, e), !1);
  }
  function eu(t) {
    return t != null &&
      typeof t != "boolean" &&
      (t.once === !0 || t.signal instanceof AbortSignal)
      ? { capture: t.capture, passive: t.passive }
      : t;
  }
  function z0(t) {
    return t == null
      ? "c=0"
      : typeof t == "boolean"
        ? "c=" + (t ? "1" : "0")
        : "c=" + (t.capture ? "1" : "0");
  }
  function O0(t, l, a, e) {
    if (t.length === 0) return -1;
    e = z0(e);
    for (var u = 0; u < t.length; u++) {
      var n = t[u];
      if (n.type === l && n.listener === a && z0(n.optionsOrUseCapture) === e)
        return u;
    }
    return -1;
  }
  ((gl.prototype.dispatchEvent = function (t) {
    var l = M(this._fragmentFiber);
    if (l === null) return !0;
    l = rt(l);
    var a = this._eventListeners;
    if ((a !== null && 0 < a.length) || !t.bubbles) {
      var e =
        l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
      if (a)
        for (var u = 0; u < a.length; u++) {
          var n = a[u];
          e.addEventListener(
            n.type,
            n.attachedListener,
            eu(n.optionsOrUseCapture),
          );
        }
      if ((l.appendChild(e), (t = e.dispatchEvent(t)), a))
        for (u = 0; u < a.length; u++)
          ((n = a[u]),
            e.removeEventListener(
              n.type,
              n.attachedListener,
              eu(n.optionsOrUseCapture),
            ));
      return (l.removeChild(e), t);
    }
    return l.dispatchEvent(t);
  }),
    (gl.prototype.focus = function (t) {
      y(this._fragmentFiber.child, !0, A0, t, void 0, void 0);
    }));
  function A0(t, l) {
    return t.tag === 6 ? !1 : ((t = rt(t)), wv(t, l));
  }
  gl.prototype.focusLast = function (t) {
    var l = [];
    y(this._fragmentFiber.child, !0, us, l, void 0, void 0);
    for (var a = l.length - 1; 0 <= a && !A0(l[a], t); a--);
  };
  function us(t, l) {
    return (l.push(t), !1);
  }
  gl.prototype.blur = function () {
    var t = M(this._fragmentFiber);
    t !== null &&
      ((t = rt(t)),
      (t = $u(t).activeElement),
      t !== null && y(this._fragmentFiber.child, !1, jv, t, void 0, void 0));
  };
  function jv(t, l) {
    return t.tag === 6
      ? !1
      : ((t = rt(t)), t === l || t.contains(l) ? (l.blur(), !0) : !1);
  }
  gl.prototype.observeUsing = function (t) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(t),
      y(this._fragmentFiber.child, !1, qv, t, void 0, void 0));
  };
  function qv(t, l) {
    return (t.tag === 6 || ((t = rt(t)), l.observe(t)), !1);
  }
  gl.prototype.unobserveUsing = function (t) {
    var l = this._observers;
    if (l !== null && l.has(t)) {
      (l.delete(t), y(this._fragmentFiber.child, !1, Bv, t, void 0, void 0));
      for (var a = (l = 0); a < Bl.length; a++) {
        var e = Bl[a];
        e.fragmentInstance === this && e.observer === t
          ? t.unobserve(e.instance)
          : (Bl[l++] = e);
      }
      Bl.length = l;
    }
  };
  function Bv(t, l) {
    return (t.tag === 6 || ((t = rt(t)), l.unobserve(t)), !1);
  }
  var Bl = [],
    ns = !1;
  function Yv(t, l, a) {
    (Bl.push({ fragmentInstance: t, observer: l, instance: a }),
      ns ||
        ((ns = !0),
        Jv(function () {
          ns = !1;
          var e = Bl;
          Bl = [];
          for (var u = 0; u < e.length; u++) {
            var n = e[u];
            n.observer.unobserve(n.instance);
          }
        })));
  }
  gl.prototype.getClientRects = function () {
    var t = [];
    return (y(this._fragmentFiber.child, !1, Gv, t, void 0, void 0), t);
  };
  function Gv(t, l) {
    if (t.tag === 6) {
      t = t.stateNode;
      var a = t.ownerDocument.createRange();
      (a.selectNodeContents(t), l.push.apply(l, a.getClientRects()));
    } else ((t = rt(t)), l.push.apply(l, t.getClientRects()));
    return !1;
  }
  ((gl.prototype.getRootNode = function (t) {
    var l = M(this._fragmentFiber);
    return l === null ? this : rt(l).getRootNode(t);
  }),
    (gl.prototype.compareDocumentPosition = function (t) {
      var l = M(this._fragmentFiber);
      if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var a = [];
      y(this._fragmentFiber.child, !1, us, a, void 0, void 0);
      var e = rt(l);
      if (a.length === 0) {
        if (((a = e), q(this._fragmentFiber))) {
          t: {
            for (l = this._fragmentFiber.return; l !== null;) {
              if (l.tag === 4) {
                l = l.stateNode.containerInfo;
                break t;
              }
              if (l.tag === 3 || l.tag === 5 || l.tag === 27) break;
              l = l.return;
            }
            l = null;
          }
          l != null && (a = l);
        }
        l = this._fragmentFiber;
        var u = (e = a.compareDocumentPosition(t));
        return (
          a === t
            ? (u = Node.DOCUMENT_POSITION_CONTAINS)
            : e & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((a = yt(l)[1]),
              a === null
                ? (u = Node.DOCUMENT_POSITION_PRECEDING)
                : ((t = rt(a).compareDocumentPosition(t)),
                  (u =
                    t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((l = rt(a[0])), (u = rt(a[a.length - 1])));
      var n = q(this._fragmentFiber) ? l.parentElement : e;
      if (n == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((e = n.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (n =
          n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var i = l.compareDocumentPosition(t),
        c = u.compareDocumentPosition(t),
        f =
          i & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          c & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (c =
          e &&
          n &&
          i & Node.DOCUMENT_POSITION_FOLLOWING &&
          c & Node.DOCUMENT_POSITION_PRECEDING),
        (l =
          (e && l === t) || (n && u === t) || f || c
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!e && l === t) || (!n && u === t)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : i),
        l & Node.DOCUMENT_POSITION_DISCONNECTED ||
        l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        Qv(l, this._fragmentFiber, a[0], a[a.length - 1], t)
          ? l
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    }));
  function Qv(t, l, a, e, u) {
    var n = Ia(u);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((a = !!n))
        t: {
          for (; n !== null;) {
            if (n.tag === 7 && (n === l || n.alternate === l)) {
              a = !0;
              break t;
            }
            n = n.return;
          }
          a = !1;
        }
      return a;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return (
          (n = u.ownerDocument),
          u === n || u === n.documentElement || u === n.body
        );
      t: {
        for (n = l, l = M(l); n !== null;) {
          if (!(
            (n.tag !== 5 && n.tag !== 3 && n.tag !== 27) ||
            (n !== l && n.alternate !== l)
          )) {
            n = !0;
            break t;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING
      ? ((l = !!n) &&
          !(l = n === a) &&
          ((l = nl(a, n, Gl)),
          l === null
            ? (l = !1)
            : (y(l, !0, Ja, n, a), (n = Sl), (Sl = null), (l = n !== null))),
        l)
      : t & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((l = !!n) &&
            !(l = n === e) &&
            ((l = nl(e, n, Gl)),
            l === null
              ? (l = !1)
              : (y(l, !0, Yl, n, e),
                (n = Sl),
                (ul = Sl = null),
                (l = n !== null))),
          l)
        : !1;
  }
  function N0(t, l) {
    var a = t.ownerDocument.createRange();
    (a.selectNodeContents(t),
      (t = a.getBoundingClientRect()),
      window.scrollTo(
        window.scrollX + t.left,
        l
          ? window.scrollY + t.top
          : window.scrollY + t.bottom - window.innerHeight,
      ));
  }
  gl.prototype.scrollIntoView = function (t) {
    if (typeof t == "object") throw Error(s(566));
    var l = [];
    y(this._fragmentFiber.child, !1, us, l, void 0, void 0);
    var a = t !== !1;
    if (l.length === 0) {
      var e = yt(this._fragmentFiber);
      if (
        ((e = a ? e[1] || e[0] || M(this._fragmentFiber) : e[0] || e[1]),
        e === null)
      )
        return;
      if (e.tag === 6) {
        ((t = rt(e)), N0(t, a));
        return;
      }
      if (((e = rt(e)), e.nodeType !== 9)) {
        if (e.nodeType === 11) {
          ((a = "host" in e ? e.host : null),
            a !== null && a.scrollIntoView(t));
          return;
        }
        e.scrollIntoView(t);
      }
    }
    for (e = a ? l.length - 1 : 0; e !== (a ? -1 : l.length);) {
      var u = l[e];
      (u.tag === 6 ? ((u = rt(u)), N0(u, a)) : rt(u).scrollIntoView(t),
        (e += a ? -1 : 1));
    }
  };
  function Xv(t, l) {
    return ((t = rt(t)), _0(t, l), !1);
  }
  function _0(t, l) {
    (t.reactFragments == null && (t.reactFragments = new Set()),
      t.reactFragments.add(l));
  }
  function p0(t, l) {
    var a = l._eventListeners;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var u = a[e];
        t.addEventListener(
          u.type,
          u.attachedListener,
          eu(u.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((a = l._observers),
      a !== null &&
        a.forEach(function (n) {
          for (var i = 0, c = 0; c < Bl.length; c++) {
            var f = Bl[c];
            (f.fragmentInstance !== l ||
              f.observer !== n ||
              f.instance !== t) &&
              (Bl[i++] = f);
          }
          ((Bl.length = i), n.observe(t));
        }),
      _0(t, l));
  }
  function Lv(t, l) {
    var a = l._eventListeners;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var u = a[e];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          eu(u.optionsOrUseCapture),
        );
      }
    t.nodeType !== 3 &&
      ((a = l._observers),
      a !== null &&
        a.forEach(function (n) {
          typeof n.rootMargin == "string" ? Yv(l, n, t) : n.unobserve(t);
        }),
      t.reactFragments != null && t.reactFragments.delete(l));
  }
  function is(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l;) {
      var a = l;
      switch (((l = l.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (is(a), gn(a));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function Vv(t, l, a, e) {
    for (; t.nodeType === 1;) {
      var u = a;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!e && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (e) {
        if (!t[hu])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((n = t.getAttribute("rel")),
                n === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                n !== u.rel ||
                t.getAttribute("href") !==
                  (u.href == null || u.href === "" ? null : u.href) ||
                t.getAttribute("crossorigin") !==
                  (u.crossOrigin == null ? null : u.crossOrigin) ||
                t.getAttribute("title") !== (u.title == null ? null : u.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((n = t.getAttribute("src")),
                (n !== (u.src == null ? null : u.src) ||
                  t.getAttribute("type") !== (u.type == null ? null : u.type) ||
                  t.getAttribute("crossorigin") !==
                    (u.crossOrigin == null ? null : u.crossOrigin)) &&
                  n &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === n) return t;
      } else return t;
      if (((t = Ml(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function Zv(t, l, a) {
    if (l === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !a) ||
        ((t = Ml(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function M0(t, l) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = Ml(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function cs(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function fs(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function Kv(t, l) {
    var a = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || a.readyState !== "loading") l();
    else {
      var e = function () {
        (l(), a.removeEventListener("DOMContentLoaded", e));
      };
      (a.addEventListener("DOMContentLoaded", e), (t._reactRetry = e));
    }
  }
  function Ml(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (
          ((l = t.data),
          l === "$" ||
            l === "$!" ||
            l === "$?" ||
            l === "$~" ||
            l === "&" ||
            l === "F!" ||
            l === "F")
        )
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var ss = null;
  function D0(t) {
    t = t.nextSibling;
    for (var l = 0; t;) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "/$" || a === "/&") {
          if (l === 0) return Ml(t.nextSibling);
          l--;
        } else
          (a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&") ||
            l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function R0(t) {
    t = t.previousSibling;
    for (var l = 0; t;) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (l === 0) return t;
          l--;
        } else (a !== "/$" && a !== "/&") || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function wv(t, l) {
    function a() {
      e = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var e = !1;
    try {
      (t.ownerDocument.addEventListener("focus", a, !0),
        (t.focus || HTMLElement.prototype.focus).call(t, l));
    } finally {
      t.ownerDocument.removeEventListener("focus", a, !0);
    }
    return e;
  }
  function Jv(t) {
    y0(function () {
      y0(function (l) {
        return t(l);
      });
    });
  }
  function U0(t, l, a) {
    switch (((l = $u(a)), t)) {
      case "html":
        if (((t = l.documentElement), !t)) throw Error(s(452));
        return t;
      case "head":
        if (((t = l.head), !t)) throw Error(s(453));
        return t;
      case "body":
        if (((t = l.body), !t)) throw Error(s(454));
        return t;
      default:
        throw Error(s(451));
    }
  }
  function C0(t, l, a) {
    for (var e in a) {
      var u = a[e];
      a.hasOwnProperty(e) && u != null && ht(t, l, e, null, zv, u);
    }
    (a.dangerouslySetInnerHTML != null && (t.textContent = ""),
      t.onclick === Vl && (t.onclick = null),
      gn(t));
  }
  function os(t) {
    for (var l = t.attributes; l.length;) t.removeAttributeNode(l[0]);
    gn(t);
  }
  var Dl = new Map(),
    H0 = new Set();
  function Iu(t) {
    if (typeof t.getRootNode == "function") {
      var l = t.getRootNode();
      if (l.nodeType === 9 || l.nodeType === 11) return l;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var ya = Z.d;
  Z.d = { f: Fv, r: Wv, D: $v, C: Iv, L: kv, m: Pv, X: ly, S: ty, M: ay };
  function Fv() {
    var t = ya.f(),
      l = Ei();
    return t || l;
  }
  function Wv(t) {
    var l = ze(t);
    l !== null && l.tag === 5 && l.type === "form" ? jr(l) : ya.r(t);
  }
  var uu = typeof document > "u" ? null : document;
  function x0(t, l, a) {
    var e = uu;
    if (e && typeof l == "string" && l) {
      var u = bl(l);
      ((u = 'link[rel="' + t + '"][href="' + u + '"]'),
        typeof a == "string" && (u += '[crossorigin="' + a + '"]'),
        H0.has(u) ||
          (H0.add(u),
          (t = { rel: t, crossOrigin: a, href: l }),
          e.querySelector(u) === null &&
            ((l = e.createElement("link")),
            Kt(l, "link", t),
            xt(l),
            e.head.appendChild(l))));
    }
  }
  function $v(t) {
    (ya.D(t), x0("dns-prefetch", t, null));
  }
  function Iv(t, l) {
    (ya.C(t, l), x0("preconnect", t, l));
  }
  function kv(t, l, a) {
    ya.L(t, l, a);
    var e = uu;
    if (e && t && l) {
      var u = 'link[rel="preload"][as="' + bl(l) + '"]';
      l === "image" && a && a.imageSrcSet
        ? ((u += '[imagesrcset="' + bl(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (u += '[imagesizes="' + bl(a.imageSizes) + '"]'))
        : (u += '[href="' + bl(t) + '"]');
      var n = u;
      switch (l) {
        case "style":
          n = nu(t);
          break;
        case "script":
          n = iu(t);
      }
      if (!(
        Dl.has(n) ||
        ((t = $(
          {
            rel: "preload",
            href: l === "image" && a && a.imageSrcSet ? void 0 : t,
            as: l,
          },
          a,
        )),
        Dl.set(n, t),
        e.querySelector(u) !== null ||
          (l === "style" && e.querySelector(ku(n))) ||
          (l === "script" && e.querySelector(Pu(n))))
      )) {
        var i = e.createElement("link");
        (Kt(i, "link", t),
          l === "style" &&
            ((i[yn] = !0),
            (i.onload = i.onerror =
              function () {
                ws(i);
              })),
          xt(i),
          e.head.appendChild(i));
      }
    }
  }
  function Pv(t, l) {
    ya.m(t, l);
    var a = uu;
    if (a && t) {
      var e = l && typeof l.as == "string" ? l.as : "script",
        u =
          'link[rel="modulepreload"][as="' + bl(e) + '"][href="' + bl(t) + '"]',
        n = u;
      switch (e) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = iu(t);
      }
      if (
        !Dl.has(n) &&
        ((t = $({ rel: "modulepreload", href: t }, l)),
        Dl.set(n, t),
        a.querySelector(u) === null)
      ) {
        switch (e) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Pu(n))) return;
        }
        ((e = a.createElement("link")),
          Kt(e, "link", t),
          xt(e),
          a.head.appendChild(e));
      }
    }
  }
  function ty(t, l, a) {
    ya.S(t, l, a);
    var e = uu;
    if (e && t) {
      var u = Oe(e).hoistableStyles,
        n = nu(t);
      l = l || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if ((i = e.querySelector(ku(n)))) c.loading = 5;
        else {
          ((t = $({ rel: "stylesheet", href: t, "data-precedence": l }, a)),
            (a = Dl.get(n)) && rs(t, a));
          var f = (i = e.createElement("link"));
          (xt(f),
            Kt(f, "link", t),
            (f._p = new Promise(function (v, b) {
              ((f.onload = v), (f.onerror = b));
            })),
            f.addEventListener("load", function () {
              c.loading |= 1;
            }),
            f.addEventListener("error", function () {
              c.loading |= 2;
            }),
            (c.loading |= 4),
            pi(i, l, e));
        }
        ((i = { type: "stylesheet", instance: i, count: 1, state: c }),
          u.set(n, i));
      }
    }
  }
  function ly(t, l) {
    ya.X(t, l);
    var a = uu;
    if (a && t) {
      var e = Oe(a).hoistableScripts,
        u = iu(t),
        n = e.get(u);
      n ||
        ((n = a.querySelector(Pu(u))),
        n ||
          ((t = $({ src: t, async: !0 }, l)),
          (l = Dl.get(u)) && ds(t, l),
          (n = a.createElement("script")),
          xt(n),
          Kt(n, "link", t),
          a.head.appendChild(n)),
        (n = { type: "script", instance: n, count: 1, state: null }),
        e.set(u, n));
    }
  }
  function ay(t, l) {
    ya.M(t, l);
    var a = uu;
    if (a && t) {
      var e = Oe(a).hoistableScripts,
        u = iu(t),
        n = e.get(u);
      n ||
        ((n = a.querySelector(Pu(u))),
        n ||
          ((t = $({ src: t, async: !0, type: "module" }, l)),
          (l = Dl.get(u)) && ds(t, l),
          (n = a.createElement("script")),
          xt(n),
          Kt(n, "link", t),
          a.head.appendChild(n)),
        (n = { type: "script", instance: n, count: 1, state: null }),
        e.set(u, n));
    }
  }
  function j0(t, l, a, e) {
    var u = (u = Sa.current) ? Iu(u) : null;
    if (!u) throw Error(s(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((a = nu(a.href)),
            (l = Oe(u).hoistableStyles),
            (e = l.get(a)),
            e ||
              ((e = { type: "style", instance: null, count: 0, state: null }),
              l.set(a, e)),
            e)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          t = nu(a.href);
          var n = Oe(u).hoistableStyles,
            i = n.get(t);
          if (
            (i ||
              ((u = u.ownerDocument || u),
              (i = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              n.set(t, i),
              (n = u.querySelector(ku(t)))
                ? n._p || ((i.instance = n), (i.state.loading = 5))
                : ((n = Dl.get(t)),
                  n ||
                    ((n = {
                      rel: "preload",
                      as: "style",
                      href: a.href,
                      crossOrigin: a.crossOrigin,
                      integrity: a.integrity,
                      media: a.media,
                      hrefLang: a.hrefLang,
                      referrerPolicy: a.referrerPolicy,
                    }),
                    Dl.set(t, n)),
                  ey(u, t, n, i.state))),
            l && e === null)
          )
            throw Error(s(528, ""));
          return i;
        }
        if (l && e !== null) throw Error(s(529, ""));
        return null;
      case "script":
        return (
          (l = a.async),
          (a = a.src),
          typeof a == "string" &&
          l &&
          typeof l != "function" &&
          typeof l != "symbol"
            ? ((a = iu(a)),
              (l = Oe(u).hoistableScripts),
              (e = l.get(a)),
              e ||
                ((e = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                l.set(a, e)),
              e)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(s(444, t));
    }
  }
  function nu(t) {
    return 'href="' + bl(t) + '"';
  }
  function ku(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function q0(t) {
    return $({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function ey(t, l, a, e) {
    if ((l = t.querySelector('link[rel="preload"][as="style"][' + l + "]"))) {
      if (l[yn] !== !0) {
        e.loading = 1;
        return;
      }
    } else
      ((l = t.createElement("link")),
        (l[yn] = !0),
        (l.onload = l.onerror = ws.bind(null, l)),
        Kt(l, "link", a),
        xt(l),
        t.head.appendChild(l));
    ((e.preload = l),
      l.addEventListener("load", function () {
        return (e.loading |= 1);
      }),
      l.addEventListener("error", function () {
        return (e.loading |= 2);
      }));
  }
  function iu(t) {
    return '[src="' + bl(t) + '"]';
  }
  function Pu(t) {
    return "script[async]" + t;
  }
  function B0(t, l, a) {
    if ((l.count++, l.instance === null))
      switch (l.type) {
        case "style":
          var e = t.querySelector('style[data-href~="' + bl(a.href) + '"]');
          if (e) return ((l.instance = e), xt(e), e);
          var u = $({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (e = (t.ownerDocument || t).createElement("style")),
            xt(e),
            Kt(e, "style", u),
            pi(e, a.precedence, t),
            (l.instance = e)
          );
        case "stylesheet":
          u = nu(a.href);
          var n = t.querySelector(ku(u));
          if (n) return ((l.state.loading |= 4), (l.instance = n), xt(n), n);
          ((e = q0(a)),
            (u = Dl.get(u)) && rs(e, u),
            (n = (t.ownerDocument || t).createElement("link")),
            xt(n));
          var i = n;
          return (
            (i._p = new Promise(function (c, f) {
              ((i.onload = c), (i.onerror = f));
            })),
            Kt(n, "link", e),
            (l.state.loading |= 4),
            pi(n, a.precedence, t),
            (l.instance = n)
          );
        case "script":
          return (
            (n = iu(a.src)),
            (u = t.querySelector(Pu(n)))
              ? ((l.instance = u), xt(u), u)
              : ((e = a),
                (u = Dl.get(n)) && ((e = $({}, a)), ds(e, u)),
                (t = t.ownerDocument || t),
                (u = t.createElement("script")),
                xt(u),
                Kt(u, "link", e),
                t.head.appendChild(u),
                (l.instance = u))
          );
        case "void":
          return null;
        default:
          throw Error(s(443, l.type));
      }
    else
      l.type === "stylesheet" &&
        (l.state.loading & 4) === 0 &&
        ((e = l.instance), (l.state.loading |= 4), pi(e, a.precedence, t));
    return l.instance;
  }
  function pi(t, l, a) {
    for (
      var e = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        u = e.length ? e[e.length - 1] : null,
        n = u,
        i = 0;
      i < e.length;
      i++
    ) {
      var c = e[i];
      if (c.dataset.precedence === l) n = c;
      else if (n !== u) break;
    }
    n
      ? n.parentNode.insertBefore(t, n.nextSibling)
      : ((l = a.nodeType === 9 ? a.head : a), l.insertBefore(t, l.firstChild));
  }
  function rs(t, l) {
    (t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
      t.title == null && (t.title = l.title));
  }
  function ds(t, l) {
    (t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
      t.integrity == null && (t.integrity = l.integrity));
  }
  var Mi = null;
  function Y0(t, l, a) {
    if (Mi === null) {
      var e = new Map(),
        u = (Mi = new Map());
      u.set(a, e);
    } else ((u = Mi), (e = u.get(a)), e || ((e = new Map()), u.set(a, e)));
    if (e.has(t)) return e;
    for (
      e.set(t, null), a = a.getElementsByTagName(t), u = 0;
      u < a.length;
      u++
    ) {
      var n = a[u];
      if (
        !(
          n[hu] ||
          n[Qt] ||
          (t === "link" && n.getAttribute("rel") === "stylesheet")
        ) &&
        n.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var i = n.getAttribute(l) || "";
        i = t + i;
        var c = e.get(i);
        c ? c.push(n) : e.set(i, [n]);
      }
    }
    return e;
  }
  function ms(t, l, a) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        a,
        l === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function uy(t, l, a) {
    if (a === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof l.precedence != "string" ||
          typeof l.href != "string" ||
          l.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof l.rel != "string" ||
          typeof l.href != "string" ||
          l.href === "" ||
          l.onLoad ||
          l.onError
        )
          break;
        return l.rel === "stylesheet"
          ? ((t = l.disabled), typeof l.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          l.async &&
          typeof l.async != "function" &&
          typeof l.async != "symbol" &&
          !l.onLoad &&
          !l.onError &&
          l.src &&
          typeof l.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function G0(t, l) {
    return (
      t === "img" &&
      l.src != null &&
      l.src !== "" &&
      l.onLoad == null &&
      l.loading !== "lazy"
    );
  }
  function Q0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function X0(t) {
    return (
      (t.width || 100) *
      (t.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function L0(t, l) {
    typeof l.decode == "function" &&
      (t.imgCount++,
      l.complete || ((t.imgBytes += X0(l)), t.suspenseyImages.push(l)),
      (t = cy.bind(t)),
      l.decode().then(t, t));
  }
  function ny(t, l, a, e) {
    if (
      a.type === "stylesheet" &&
      (typeof e.media != "string" || matchMedia(e.media).matches !== !1) &&
      (a.state.loading & 4) === 0
    ) {
      if (a.instance === null) {
        var u = nu(e.href),
          n = l.querySelector(ku(u));
        if (n) {
          ((l = n._p),
            l !== null &&
              typeof l == "object" &&
              typeof l.then == "function" &&
              (t.count++, (t = tn.bind(t)), l.then(t, t)),
            (a.state.loading |= 4),
            (a.instance = n),
            xt(n));
          return;
        }
        ((n = l.ownerDocument || l),
          (e = q0(e)),
          (u = Dl.get(u)) && rs(e, u),
          (n = n.createElement("link")),
          xt(n));
        var i = n;
        ((i._p = new Promise(function (c, f) {
          ((i.onload = c), (i.onerror = f));
        })),
          Kt(n, "link", e),
          (a.instance = n));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(a, l),
        (l = a.state.preload) &&
          (a.state.loading & 3) === 0 &&
          (t.count++,
          (a = tn.bind(t)),
          l.addEventListener("load", a),
          l.addEventListener("error", a)));
    }
  }
  var Di = 0;
  function iy(t, l) {
    return (
      t.stylesheets && t.count === 0 && Ui(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (a) {
            var e = setTimeout(function () {
              if ((t.stylesheets && Ui(t, t.stylesheets), t.unsuspend)) {
                var n = t.unsuspend;
                ((t.unsuspend = null), n());
              }
            }, 6e4 + l);
            0 < t.imgBytes && Di === 0 && (Di = 62500 * Av());
            var u = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && Ui(t, t.stylesheets), t.unsuspend))
                ) {
                  var n = t.unsuspend;
                  ((t.unsuspend = null), n());
                }
              },
              (t.imgBytes > Di ? 50 : 800) + l,
            );
            return (
              (t.unsuspend = a),
              function () {
                ((t.unsuspend = null), clearTimeout(e), clearTimeout(u));
              }
            );
          }
        : null
    );
  }
  function V0(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Ui(t, t.stylesheets);
      else if (t.unsuspend) {
        var l = t.unsuspend;
        ((t.unsuspend = null), l());
      }
    }
  }
  function tn() {
    (this.count--, V0(this));
  }
  function cy() {
    (this.imgCount--, V0(this));
  }
  var Ri = null;
  function Ui(t, l) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Ri = new Map()),
        l.forEach(fy, t),
        (Ri = null),
        tn.call(t)));
  }
  function fy(t, l) {
    if (!(l.state.loading & 4)) {
      var a = Ri.get(t);
      if (a) var e = a.get(null);
      else {
        ((a = new Map()), Ri.set(t, a));
        for (
          var u = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            n = 0;
          n < u.length;
          n++
        ) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
            (a.set(i.dataset.precedence, i), (e = i));
        }
        e && a.set(null, e);
      }
      ((u = l.instance),
        (i = u.getAttribute("data-precedence")),
        (n = a.get(i) || e),
        n === e && a.set(null, u),
        a.set(i, u),
        this.count++,
        (e = tn.bind(this)),
        u.addEventListener("load", e),
        u.addEventListener("error", e),
        n
          ? n.parentNode.insertBefore(u, n.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(u, t.firstChild)),
        (l.state.loading |= 4));
    }
  }
  var cu = {
    $$typeof: Ht,
    Provider: null,
    Consumer: null,
    _currentValue: la,
    _currentValue2: la,
    _threadCount: 0,
  };
  function sy(t, l, a, e, u, n, i, c, f) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = wi(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = wi(0)),
      (this.hiddenUpdates = wi(null)),
      (this.identifierPrefix = e),
      (this.onUncaughtError = u),
      (this.onCaughtError = n),
      (this.onRecoverableError = i),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = f),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function Z0(t, l, a, e, u, n, i, c, f, v, b, O) {
    return (
      (t = new sy(t, l, a, i, f, v, b, O, c)),
      (l = 1),
      n === !0 && (l |= 24),
      (n = Pt(3, null, null, l)),
      (t.current = n),
      (n.stateNode = t),
      (l = pc()),
      l.refCount++,
      (t.pooledCache = l),
      l.refCount++,
      (n.memoizedState = { element: e, isDehydrated: a, cache: l }),
      Uc(n),
      t
    );
  }
  function K0(t) {
    return t ? ((t = He), t) : He;
  }
  function w0(t, l, a, e, u, n) {
    ((u = K0(u)),
      e.context === null ? (e.context = u) : (e.pendingContext = u),
      (e = Da(l)),
      (e.payload = { element: a }),
      (n = n === void 0 ? null : n),
      n !== null && (e.callback = n),
      (a = Ra(t, e, l)),
      a !== null && (el(a, t, l), Uu(a, t, l)));
  }
  function J0(t, l) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < l ? a : l;
    }
  }
  function hs(t, l) {
    (J0(t, l), (t = t.alternate) && J0(t, l));
  }
  function F0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = le(t, 67108864);
      (l !== null && el(l, t, 67108864), hs(t, 67108864));
    }
  }
  function W0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = yl();
      l = Ji(l);
      var a = le(t, l);
      (a !== null && el(a, t, l), hs(t, l));
    }
  }
  var fu = !0;
  function oy(t, l, a, e) {
    var u = H.T;
    H.T = null;
    var n = Z.p;
    try {
      ((Z.p = 2), vs(t, l, a, e));
    } finally {
      ((Z.p = n), (H.T = u));
    }
  }
  function ry(t, l, a, e) {
    var u = H.T;
    H.T = null;
    var n = Z.p;
    try {
      ((Z.p = 8), vs(t, l, a, e));
    } finally {
      ((Z.p = n), (H.T = u));
    }
  }
  function vs(t, l, a, e) {
    if (fu) {
      var u = ys(e);
      if (u === null) ($f(t, l, e, Ci, a), I0(t, e));
      else if (my(u, t, l, a, e)) e.stopPropagation();
      else if ((I0(t, e), l & 4 && -1 < dy.indexOf(t))) {
        for (; u !== null;) {
          var n = ze(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (((n = n.stateNode), n.current.memoizedState.isDehydrated)) {
                  var i = $a(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i;) {
                      var f = 1 << (31 - sl(i));
                      ((c.entanglements[1] |= f), (i &= ~f));
                    }
                    (Pl(n), (ft & 6) === 0 && ((gi = cl() + 500), Ju(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((c = le(n, 2)), c !== null && el(c, n, 2), Ei(), hs(n, 2));
            }
          if (((n = ys(e)), n === null && $f(t, l, e, Ci, a), n === u)) break;
          u = n;
        }
        u !== null && e.stopPropagation();
      } else $f(t, l, e, null, a);
    }
  }
  function ys(t) {
    return ((t = tc(t)), gs(t));
  }
  var Ci = null;
  function gs(t) {
    if (((Ci = null), (t = Ia(t)), t !== null)) {
      var l = j(t);
      if (l === null) t = null;
      else {
        var a = l.tag;
        if (a === 13) {
          if (((t = W(l)), t !== null)) return t;
          t = null;
        } else if (a === 31) {
          if (((t = nt(l)), t !== null)) return t;
          t = null;
        } else if (a === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return ((Ci = t), null);
  }
  function $0(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Am()) {
          case xs:
            return 2;
          case js:
            return 8;
          case rn:
          case Nm:
            return 32;
          case qs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ss = !1,
    La = null,
    Va = null,
    Za = null,
    ln = new Map(),
    an = new Map(),
    Ka = [],
    dy =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function I0(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        La = null;
        break;
      case "dragenter":
      case "dragleave":
        Va = null;
        break;
      case "mouseover":
      case "mouseout":
        Za = null;
        break;
      case "pointerover":
      case "pointerout":
        ln.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        an.delete(l.pointerId);
    }
  }
  function en(t, l, a, e, u, n) {
    return t === null || t.nativeEvent !== n
      ? ((t = {
          blockedOn: l,
          domEventName: a,
          eventSystemFlags: e,
          nativeEvent: n,
          targetContainers: [u],
        }),
        l !== null && ((l = ze(l)), l !== null && F0(l)),
        t)
      : ((t.eventSystemFlags |= e),
        (l = t.targetContainers),
        u !== null && l.indexOf(u) === -1 && l.push(u),
        t);
  }
  function my(t, l, a, e, u) {
    switch (l) {
      case "focusin":
        return ((La = en(La, t, l, a, e, u)), !0);
      case "dragenter":
        return ((Va = en(Va, t, l, a, e, u)), !0);
      case "mouseover":
        return ((Za = en(Za, t, l, a, e, u)), !0);
      case "pointerover":
        var n = u.pointerId;
        return (ln.set(n, en(ln.get(n) || null, t, l, a, e, u)), !0);
      case "gotpointercapture":
        return (
          (n = u.pointerId),
          an.set(n, en(an.get(n) || null, t, l, a, e, u)),
          !0
        );
    }
    return !1;
  }
  function k0(t) {
    var l = Ia(t.target);
    if (l !== null) {
      var a = j(l);
      if (a !== null) {
        if (((l = a.tag), l === 13)) {
          if (((l = W(a)), l !== null)) {
            ((t.blockedOn = l),
              Vs(t.priority, function () {
                W0(a);
              }));
            return;
          }
        } else if (l === 31) {
          if (((l = nt(a)), l !== null)) {
            ((t.blockedOn = l),
              Vs(t.priority, function () {
                W0(a);
              }));
            return;
          }
        } else if (l === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Hi(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length;) {
      var a = ys(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var e = new a.constructor(a.type, a);
        ((Pi = e), a.target.dispatchEvent(e), (Pi = null));
      } else return ((l = ze(a)), l !== null && F0(l), (t.blockedOn = a), !1);
      l.shift();
    }
    return !0;
  }
  function P0(t, l, a) {
    Hi(t) && a.delete(l);
  }
  function hy() {
    ((Ss = !1),
      La !== null && Hi(La) && (La = null),
      Va !== null && Hi(Va) && (Va = null),
      Za !== null && Hi(Za) && (Za = null),
      ln.forEach(P0),
      an.forEach(P0));
  }
  function xi(t, l) {
    t.blockedOn === l &&
      ((t.blockedOn = null),
      Ss ||
        ((Ss = !0),
        d.unstable_scheduleCallback(d.unstable_NormalPriority, hy)));
  }
  var ji = null;
  function tm(t) {
    ji !== t &&
      ((ji = t),
      d.unstable_scheduleCallback(d.unstable_NormalPriority, function () {
        ji === t && (ji = null);
        for (var l = 0; l < t.length; l += 3) {
          var a = t[l],
            e = t[l + 1],
            u = t[l + 2];
          if (typeof e != "function") {
            if (gs(e || a) === null) continue;
            break;
          }
          var n = ze(a);
          n !== null &&
            (t.splice(l, 3),
            (l -= 3),
            kc(n, { pending: !0, data: u, method: a.method, action: e }, e, u));
        }
      }));
  }
  function su(t) {
    function l(f) {
      return xi(f, t);
    }
    (La !== null && xi(La, t),
      Va !== null && xi(Va, t),
      Za !== null && xi(Za, t),
      ln.forEach(l),
      an.forEach(l));
    for (var a = 0; a < Ka.length; a++) {
      var e = Ka[a];
      e.blockedOn === t && (e.blockedOn = null);
    }
    for (; 0 < Ka.length && ((a = Ka[0]), a.blockedOn === null);)
      (k0(a), a.blockedOn === null && Ka.shift());
    if (((a = (t.ownerDocument || t).$$reactFormReplay), a != null))
      for (e = 0; e < a.length; e += 3) {
        var u = a[e],
          n = a[e + 1],
          i = u[kt] || null;
        if (typeof n == "function") i || tm(a);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (((u = n), (i = n[kt] || null))) c = i.formAction;
            else if (gs(u) !== null) continue;
          } else c = i.action;
          (typeof c == "function" ? (a[e + 1] = c) : (a.splice(e, 3), (e -= 3)),
            tm(a));
        }
      }
  }
  function lm() {
    function t(n) {
      n.canIntercept &&
        n.info === "react-transition" &&
        n.intercept({
          handler: function () {
            return new Promise(function (i) {
              return (u = i);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function l() {
      (u !== null && (u(), (u = null)), e || setTimeout(a, 20));
    }
    function a() {
      if (!e && !navigation.transition) {
        var n = navigation.currentEntry;
        n &&
          n.url != null &&
          navigation.navigate(n.url, {
            state: n.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var e = !1,
        u = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", l),
        navigation.addEventListener("navigateerror", l),
        setTimeout(a, 100),
        function () {
          ((e = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", l),
            navigation.removeEventListener("navigateerror", l),
            u !== null && (u(), (u = null)));
        }
      );
    }
  }
  function Ts(t) {
    this._internalRoot = t;
  }
  ((qi.prototype.render = Ts.prototype.render =
    function (t) {
      var l = this._internalRoot;
      if (l === null) throw Error(s(409));
      var a = l.current,
        e = yl();
      w0(a, e, t, l, null, null);
    }),
    (qi.prototype.unmount = Ts.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var l = t.containerInfo;
          (w0(t.current, 2, null, t, null, null), Ei(), (l[be] = null));
        }
      }));
  function qi(t) {
    this._internalRoot = t;
  }
  qi.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var l = Ls();
      t = { blockedOn: null, target: t, priority: l };
      for (var a = 0; a < Ka.length && l !== 0 && l < Ka[a].priority; a++);
      (Ka.splice(a, 0, t), a === 0 && k0(t));
    }
  };
  var am = E.version;
  if (am !== "19.3.1") throw Error(s(527, am, "19.3.1"));
  Z.findDOMNode = function (t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function"
        ? Error(s(188))
        : ((t = Object.keys(t).join(",")), Error(s(268, t)));
    return (
      (t = Q(l)),
      (t = t !== null ? A(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var vy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: H,
    reconcilerVersion: "19.3.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bi.isDisabled && Bi.supportsFiber)
      try {
        ((ru = Bi.inject(vy)), (fl = Bi));
      } catch {}
  }
  return (
    (nn.createRoot = function (t, l) {
      if (!_(t)) throw Error(s(299));
      var a = !1,
        e = "",
        u = Kr,
        n = wr,
        i = Jr;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (e = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (n = l.onCaughtError),
          l.onRecoverableError !== void 0 && (i = l.onRecoverableError)),
        (l = Z0(t, 1, !1, null, null, a, e, null, u, n, i, lm)),
        (t[be] = l.current),
        Wf(t),
        new Ts(l)
      );
    }),
    (nn.hydrateRoot = function (t, l, a) {
      if (!_(t)) throw Error(s(299));
      var e = !1,
        u = "",
        n = Kr,
        i = wr,
        c = Jr,
        f = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (e = !0),
          a.identifierPrefix !== void 0 && (u = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (n = a.onUncaughtError),
          a.onCaughtError !== void 0 && (i = a.onCaughtError),
          a.onRecoverableError !== void 0 && (c = a.onRecoverableError),
          a.formState !== void 0 && (f = a.formState)),
        (l = Z0(t, 1, !0, l, a ?? null, e, u, f, n, i, c, lm)),
        (l.context = K0(null)),
        (a = l.current),
        (e = yl()),
        (e = Ji(e)),
        (u = Da(e)),
        (u.callback = null),
        Ra(a, u, e),
        (a = e),
        (l.current.lanes = a),
        mu(l, a),
        Pl(l),
        (t[be] = l.current),
        Wf(t),
        new qi(l)
      );
    }),
    (nn.version = "19.3.1"),
    nn
  );
}
var dm;
function Ny() {
  if (dm) return zs.exports;
  dm = 1;
  function d() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d);
      } catch (E) {
        console.error(E);
      }
  }
  return (d(), (zs.exports = Ay()), zs.exports);
}
var _y = Ny();
const py = [
  { href: "#work", label: "Chart / Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact ↗", bearing: "Contact" },
];
function My({ night: d, onToggleTheme: E, onNavigate: N }) {
  return g.jsxs("header", {
    className: "nav wrap",
    children: [
      g.jsxs("a", {
        className: "brand",
        href: "#",
        "aria-label": "palomo. — back to top",
        children: [
          [..."palomo"].map((s, _) =>
            g.jsx(
              "span",
              {
                className: "brand-letter",
                style: { "--letter": _ },
                "aria-hidden": "true",
                children: s,
              },
              _,
            ),
          ),
          g.jsx("span", {
            className: "brand-dot",
            "aria-hidden": "true",
            children: ".",
          }),
        ],
      }),
      g.jsxs("nav", {
        "aria-label": "Main navigation",
        children: [
          py.map((s) =>
            g.jsx(
              "a",
              {
                href: s.href,
                onClick: () => N(s.bearing ?? s.label),
                children: s.label,
              },
              s.href,
            ),
          ),
          g.jsx("button", {
            className: "theme-toggle",
            id: "theme-toggle",
            "aria-pressed": d,
            "aria-label": "Toggle after hours theme",
            onClick: E,
            children: d ? "☀" : "☾",
          }),
        ],
      }),
    ],
  });
}
function Dy({ bearingLabel: d }) {
  return g.jsxs("section", {
    className: "wrap chart-intro",
    children: [
      g.jsxs("div", {
        children: [
          g.jsxs("div", {
            className: "eyebrow",
            children: [
              g.jsx("span", { className: "dot" }),
              " CHRISTIAN PALOMO · THE GRAND LINE OF CODE",
              " ",
            ],
          }),
          g.jsxs("h1", {
            children: [
              "Charting my own",
              g.jsx("br", {}),
              g.jsx("span", { className: "accent", children: "Grand Line." }),
            ],
          }),
          g.jsxs("p", {
            children: [
              " ",
              "Computer science student. Web developer. Always exploring.",
              g.jsx("br", {}),
              " A collection of things I’ve built, one island at a time.",
              " ",
            ],
          }),
        ],
      }),
      g.jsxs("div", {
        className: "log-pose log-pose-sourced",
        children: [
          g.jsxs("div", {
            className: "strawhat-art",
            tabIndex: "0",
            "aria-label": "Straw Hat Pirates flag",
            children: [
              g.jsx("img", {
                className: "strawhat-logo",
                src: "assets/straw-hat-jolly-roger.png",
                width: "999",
                height: "601",
                alt: "Straw Hat Pirates skull-and-crossbones wearing Luffy’s yellow hat",
              }),
              g.jsx("span", { children: "STRAW HAT PIRATES" }),
            ],
          }),
          g.jsx("a", {
            className: "log-pose-art",
            href: "#project-map",
            "aria-label": "Explore the project map",
            title: "Explore the project map",
            children: g.jsx("img", {
              className: "log-pose-image",
              src: "assets/log-pose-defchris.svg",
              width: "400",
              height: "350",
              alt: "One Piece Log Pose: a glass dome with a suspended magnetic needle on a circular base",
            }),
          }),
          g.jsx("span", { className: "eyebrow", children: "LOG POSE" }),
          g.jsx("span", { id: "bearing-label", children: d }),
        ],
      }),
    ],
  });
}
const Rl = [
  {
    id: "cinema",
    island: "Water Seven",
    title: "Movie discovery & favorites",
    category: "WEB APPLICATION · OCT 2026",
    description:
      "Movie search and popular titles powered by TMDB, with favorites that stay saved between visits.",
    tags: ["React", "JavaScript", "React Router", "TMDB API"],
    detail:
      "Reusable components handle loading and error states. React Context manages favorites, local storage preserves them, and React Router connects search and favorites views.",
    x: "14%",
    y: "47%",
    bearing: -45,
    position: { x: "20%", y: "42%" },
    label: "Explore Water Seven: Movie discovery",
    shortTitle: "Movie discovery",
  },
  {
    id: "vision",
    island: "Ohara",
    title: "Making sense of pixels",
    category: "COMPUTER VISION · FEB 2026",
    description:
      "A computer vision and compression framework built from the fundamentals. Identify structural regions, find their centers, and reduce binary image data by up to 80%.",
    tags: ["Python", "Otsu’s thresholding", "Run-length encoding"],
    detail:
      "Implemented Otsu’s thresholding from scratch, manual blob coloring to isolate and filter regions and calculate centroids, plus a run-length encoder and decoder.",
    x: "32%",
    y: "77%",
    bearing: 135,
    position: { x: "40%", y: "73%" },
    label: "Explore Ohara: Computer vision",
    shortTitle: "Computer vision",
  },
  {
    id: "signal",
    island: "Skypiea",
    title: "From noise to color",
    category: "IMAGE PROCESSING · APR 2026",
    description:
      "A signal-processing engine for periodic noise removal, grayscale-to-color mapping, and green-screen background replacement.",
    tags: ["Python", "2D DFT", "Chroma keying"],
    detail:
      "Manual forward and inverse 2D Fourier transforms, custom band-reject filters, intensity slicing, sine-based color mapping, and Euclidean pixel-distance thresholds.",
    x: "75%",
    y: "74%",
    bearing: 65,
    position: { x: "80%", y: "67%" },
    label: "Explore Skypiea: Signal processing",
    shortTitle: "Signal processing",
  },
  {
    id: "bookmarks",
    island: "Sabaody",
    title: "A home for saved links",
    category: "BROWSER EXTENSION · JUN 2026",
    description:
      "A bookmarking extension with persistent URL storage and a live list that stays synchronized through Firebase database listeners.",
    tags: ["JavaScript", "Firebase", "HTML / CSS"],
    detail:
      "Save URLs, open bookmarks, and clear entries through a simple interface backed by Firebase Realtime Database.",
    x: "79%",
    y: "32%",
    bearing: 30,
    position: { x: "72%", y: "28%" },
    label: "Explore Sabaody: Browser extension",
    shortTitle: "Browser extension",
  },
  {
    id: "pirates",
    island: "Wano",
    title: "Pirates vs. Marines",
    category: "GAME DEVELOPMENT · APR 2024",
    description:
      "A C++ game with character training, combat progression, and player stats that can be saved and loaded.",
    tags: ["C++", "Object-oriented design"],
    detail:
      "Polymorphism, inheritance, and classes drive character interactions and gameplay. File-based persistence preserves player progress.",
    x: "50%",
    y: "48%",
    bearing: -10,
    position: { x: "50%", y: "44%" },
    label: "Explore Wano: C++ game",
    shortTitle: "C++ game",
  },
];
function Ry() {
  return g.jsxs("div", {
    className: "chart-heading",
    children: [
      g.jsxs("div", {
        children: [
          g.jsx("span", {
            className: "eyebrow",
            children: "01 / AN ADVENTURE IN FIVE ISLANDS",
          }),
          g.jsx("h2", { children: "Pick an island. Explore a build." }),
        ],
      }),
      g.jsxs("a", {
        className: "chart-coordinate full-chart",
        href: "assets/grand-line-chart.png",
        target: "_blank",
        rel: "noopener",
        children: [
          "VIEW THE FULL-SIZE CHART ↗",
          g.jsx("br", {}),
          "FIVE STOPS. NO WRONG TURNS.",
        ],
      }),
    ],
  });
}
const Uy = 27,
  Cy = `CHART NO. ${String(Uy).padStart(3, "0")}`;
function Hy({ selected: d, visited: E, onSelect: N }) {
  const s = Rl.find((_) => _.id === d);
  return g.jsxs("div", {
    className: "chart illustrated-chart",
    "aria-label": "Interactive nautical chart with five project islands",
    children: [
      g.jsx("img", {
        className: "chart-artwork",
        src: "assets/grand-line-chart.png",
        alt: "Illustrated Grand Line-inspired chart with a canal city, library tree, cloud kingdom, mangrove grove and mountain pagodas",
        fetchPriority: "high",
      }),
      g.jsxs("div", {
        className: "chart-top",
        children: [
          g.jsx("span", { children: "THE GRAND LINE · PALOMO’S CHART" }),
          g.jsx("span", { children: Cy }),
        ],
      }),
      Rl.map((_, j) =>
        g.jsxs(
          "button",
          {
            className: "island",
            "data-project": _.id,
            style: { "--x": _.position.x, "--y": _.position.y },
            "aria-label": _.label,
            "aria-pressed": d === _.id,
            onClick: () => N(_.id),
            children: [
              g.jsxs("span", {
                className: "island-number",
                children: ["0", j + 1],
              }),
              g.jsx("strong", { children: _.island }),
              g.jsx("small", { children: _.shortTitle }),
            ],
          },
          _.id,
        ),
      ),
      g.jsx("div", {
        className: "ship thousand-sunny",
        id: "ship",
        style: { "--ship-x": s.x, "--ship-y": s.y },
        children: g.jsx("img", {
          src: "assets/thousand-sunny-cutout.png",
          alt: "Thousand Sunny sailing between project islands",
          width: "300",
          height: "300",
          decoding: "async",
        }),
      }),
      g.jsxs("div", {
        className: "chart-bottom",
        children: [
          g.jsx("span", {
            children: "◌ SELECT AN ISLAND TO OPEN ITS SHIP’S LOG",
          }),
          g.jsxs("span", {
            id: "explored",
            children: ["0", E.size, " / 05 EXPLORED"],
          }),
        ],
      }),
    ],
  });
}
let xy = () => {};
function jy(d) {
  let E;
  return () => (E === void 0 && (E = d()), E);
}
const qy = (d) => d,
  Rs = (d) => d * 1e3,
  _s = (d) => d / 1e3,
  By = (d) => Array.isArray(d) && typeof d[0] == "number",
  Yy = (d, E, N = 10) => {
    let s = "";
    const _ = Math.max(Math.round(E / N), 2);
    for (let j = 0; j < _; j++)
      s += Math.round(d(j / (_ - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${s.substring(0, s.length - 2)})`;
  },
  Gy = (d) => d !== null;
function Qy(d, { repeat: E, repeatType: N = "loop" }, s, _ = 1) {
  const j = d.filter(Gy),
    nt = _ < 0 || (E && N !== "loop" && E % 2 === 1) ? 0 : j.length - 1;
  return !nt || s === void 0 ? j[nt] : s;
}
class Xy {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((E) => {
      this.resolve = E;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(E, N) {
    return this.finished.then(E, N);
  }
}
function Ly(d) {
  for (let E = 1; E < d.length; E++) d[E] ?? (d[E] = d[E - 1]);
}
const gm = (d) => d.startsWith("--");
function Vy(d, E, N) {
  gm(E) ? d.style.setProperty(E, N) : (d.style[E] = N);
}
const Zy = {};
function Sm(d, E) {
  const N = jy(d);
  return () => Zy[E] ?? N();
}
const Ky = Sm(() => window.ScrollTimeline !== void 0, "scrollTimeline"),
  Tm = Sm(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  cn = ([d, E, N, s]) => `cubic-bezier(${d}, ${E}, ${N}, ${s})`,
  mm = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: cn([0, 0.65, 0.55, 1]),
    circOut: cn([0.55, 0, 1, 0.45]),
    backIn: cn([0.31, 0.01, 0.66, -0.59]),
    backOut: cn([0.33, 1.53, 0.69, 0.99]),
  };
function Em(d, E) {
  if (d)
    return typeof d == "function"
      ? Tm()
        ? Yy(d, E)
        : "ease-out"
      : By(d)
        ? cn(d)
        : Array.isArray(d)
          ? d.map((N) => Em(N, E) || mm.easeOut)
          : mm[d];
}
function wy(
  d,
  E,
  N,
  {
    delay: s = 0,
    duration: _ = 300,
    repeat: j = 0,
    repeatType: W = "loop",
    ease: nt = "easeOut",
    times: V,
  } = {},
  Q = void 0,
) {
  const A = { [E]: N };
  V && (A.offset = V);
  const y = Em(nt, _);
  Array.isArray(y) && (A.easing = y);
  const M = {
    delay: s,
    duration: _,
    easing: Array.isArray(y) ? "linear" : y,
    fill: "both",
    iterations: j + 1,
    direction: W === "reverse" ? "alternate" : "normal",
  };
  return (Q && (M.pseudoElement = Q), d.animate(A, M));
}
function Jy(d) {
  return typeof d == "function" && "applyToOptions" in d;
}
function Fy({ type: d, ...E }) {
  return Jy(d) && Tm()
    ? d.applyToOptions(E)
    : (E.duration ?? (E.duration = 300), E.ease ?? (E.ease = "easeOut"), E);
}
class Wy extends Xy {
  constructor(E) {
    if (
      (super(),
      (this.finishedTime = null),
      (this.isStopped = !1),
      (this.manualStartTime = null),
      !E)
    )
      return;
    const {
      element: N,
      name: s,
      keyframes: _,
      pseudoElement: j,
      allowFlatten: W = !1,
      finalKeyframe: nt,
      onComplete: V,
    } = E;
    ((this.isPseudoElement = !!j),
      (this.allowFlatten = W),
      (this.options = E),
      xy(typeof E.type != "string"));
    const Q = Fy(E);
    ((this.animation = wy(N, s, _, Q, j)),
      Q.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !j)) {
          const A = Qy(_, this.options, nt, this.speed);
          (this.updateMotionValue && this.updateMotionValue(A),
            Vy(N, s, A),
            this.animation.cancel());
        }
        (V?.(), this.notifyFinished());
      }));
  }
  play() {
    this.isStopped ||
      ((this.manualStartTime = null),
      this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: E } = this;
    E === "idle" ||
      E === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    const E = this.options?.element;
    !this.isPseudoElement && E?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const E = this.animation.effect?.getComputedTiming?.().duration || 0;
    return _s(Number(E));
  }
  get iterationDuration() {
    const { delay: E = 0 } = this.options || {};
    return this.duration + _s(E);
  }
  get time() {
    return _s(Number(this.animation.currentTime) || 0);
  }
  set time(E) {
    const N = this.finishedTime !== null;
    ((this.manualStartTime = null),
      (this.finishedTime = null),
      (this.animation.currentTime = Rs(E)),
      N && this.animation.pause());
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(E) {
    (E < 0 && (this.finishedTime = null), (this.animation.playbackRate = E));
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(E) {
    this.manualStartTime = this.animation.startTime = E;
  }
  attachTimeline({ timeline: E, rangeStart: N, rangeEnd: s, observe: _ }) {
    return (
      this.allowFlatten &&
        this.animation.effect?.updateTiming({ easing: "linear" }),
      (this.animation.onfinish = null),
      E && Ky()
        ? ((this.animation.timeline = E),
          N && (this.animation.rangeStart = N),
          s && (this.animation.rangeEnd = s),
          qy)
        : _(this)
    );
  }
}
class $y {
  constructor(E) {
    ((this.stop = () => this.runAll("stop")),
      (this.animations = E.filter(Boolean)));
  }
  get finished() {
    return Promise.all(this.animations.map((E) => E.finished));
  }
  getAll(E) {
    return this.animations[0][E];
  }
  setAll(E, N) {
    for (let s = 0; s < this.animations.length; s++) this.animations[s][E] = N;
  }
  attachTimeline(E) {
    const N = this.animations.map((s) => s.attachTimeline(E));
    return () => {
      N.forEach((s, _) => {
        (s && s(), this.animations[_].stop());
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  set time(E) {
    this.setAll("time", E);
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(E) {
    this.setAll("speed", E);
  }
  get state() {
    return this.getAll("state");
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    return hm(this.animations, "duration");
  }
  get iterationDuration() {
    return hm(this.animations, "iterationDuration");
  }
  runAll(E) {
    this.animations.forEach((N) => N[E]());
  }
  play() {
    this.runAll("play");
  }
  pause() {
    this.runAll("pause");
  }
  cancel() {
    this.runAll("cancel");
  }
  complete() {
    this.runAll("complete");
  }
}
function hm(d, E) {
  let N = 0;
  for (let s = 0; s < d.length; s++) {
    const _ = d[s][E];
    _ !== null && _ > N && (N = _);
  }
  return N;
}
class Iy extends $y {
  then(E, N) {
    return this.finished.finally(E).then(() => {});
  }
}
const vm = new WeakMap(),
  ky = (d, E = "") => `${d}:${E}`;
function Py(d) {
  let E = vm.get(d);
  return (E || ((E = new Map()), vm.set(d, E)), E);
}
function tg(d, E) {
  if (d?.inherit && E) {
    const { inherit: N, ...s } = d;
    return { ...E, ...s };
  }
  return d;
}
function lg(d, E) {
  const N = d?.[E] ?? d?.default ?? d;
  return N !== d ? tg(N, d) : N;
}
const ag = [
    "borderTopLeftRadius",
    "borderTopRightRadius",
    "borderBottomRightRadius",
    "borderBottomLeftRadius",
  ],
  eg = new Set([
    "borderWidth",
    "borderTopWidth",
    "borderRightWidth",
    "borderBottomWidth",
    "borderLeftWidth",
    "borderRadius",
    ...ag,
    "width",
    "maxWidth",
    "height",
    "maxHeight",
    "top",
    "right",
    "bottom",
    "left",
    "inset",
    "insetBlock",
    "insetBlockStart",
    "insetBlockEnd",
    "insetInline",
    "insetInlineStart",
    "insetInlineEnd",
    "padding",
    "paddingTop",
    "paddingRight",
    "paddingBottom",
    "paddingLeft",
    "paddingBlock",
    "paddingBlockStart",
    "paddingBlockEnd",
    "paddingInline",
    "paddingInlineStart",
    "paddingInlineEnd",
    "margin",
    "marginTop",
    "marginRight",
    "marginBottom",
    "marginLeft",
    "marginBlock",
    "marginBlockStart",
    "marginBlockEnd",
    "marginInline",
    "marginInlineStart",
    "marginInlineEnd",
    "fontSize",
    "backgroundPositionX",
    "backgroundPositionY",
  ]);
function ug(d, E) {
  for (let N = 0; N < d.length; N++)
    typeof d[N] == "number" && eg.has(E) && (d[N] = d[N] + "px");
}
function ng(d, E, N) {
  if (d == null) return [];
  if (d instanceof EventTarget) return [d];
  if (typeof d == "string") {
    const _ = document.querySelectorAll(d);
    return _ ? Array.from(_) : [];
  }
  return Array.from(d).filter((s) => s != null);
}
function ym(d, E) {
  const N = window.getComputedStyle(d);
  return gm(E) ? N.getPropertyValue(E) : N[E];
}
function ig(d, E, N, s) {
  if (d == null) return [];
  const _ = ng(d),
    j = _.length,
    W = [];
  for (let V = 0; V < j; V++) {
    const Q = _[V],
      A = { ...N };
    typeof A.delay == "function" && (A.delay = A.delay(V, j));
    for (const y in E) {
      let M = E[y];
      Array.isArray(M) || (M = [M]);
      const q = { ...lg(A, y) };
      (q.duration && (q.duration = Rs(q.duration)),
        q.delay && (q.delay = Rs(q.delay)));
      const yt = Py(Q),
        zt = ky(y, q.pseudoElement || ""),
        rt = yt.get(zt);
      (rt && rt.stop(),
        W.push({
          map: yt,
          key: zt,
          unresolvedKeyframes: M,
          options: {
            ...q,
            element: Q,
            name: y,
            allowFlatten: !A.type && !A.ease,
          },
        }));
    }
  }
  for (let V = 0; V < W.length; V++) {
    const { unresolvedKeyframes: Q, options: A } = W[V],
      { element: y, name: M, pseudoElement: q } = A;
    (!q && Q[0] === null && (Q[0] = ym(y, M)),
      Ly(Q),
      ug(Q, M),
      !q && Q.length < 2 && Q.unshift(ym(y, M)),
      (A.keyframes = Q));
  }
  const nt = [];
  for (let V = 0; V < W.length; V++) {
    const { map: Q, key: A, options: y } = W[V],
      M = new Wy(y);
    (Q.set(A, M), M.finished.finally(() => Q.delete(A)), nt.push(M));
  }
  return nt;
}
const cg = (d) => {
    function E(N, s, _) {
      return new Iy(ig(N, s, _));
    }
    return E;
  },
  fg = cg();
function sg({ project: d, active: E, shouldAnimate: N }) {
  const s = Yt.useRef(null);
  return (
    Yt.useEffect(() => {
      if (
        !E ||
        !N ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const _ = fg(
        s.current,
        { opacity: [0, 1], transform: ["translateY(.4rem)", "translateY(0)"] },
        { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
      );
      return () => {
        (_.stop(),
          s.current?.style.removeProperty("opacity"),
          s.current?.style.removeProperty("transform"));
      };
    }, [E, N]),
    g.jsxs("section", {
      ref: s,
      className: `project-page${E ? " is-current" : ""}`,
      "data-project-page": d.id,
      "aria-hidden": !E,
      inert: !E,
      children: [
        g.jsx("span", { className: "island-category", children: d.category }),
        g.jsx("h3", { id: `project-title-${d.id}`, children: d.title }),
        g.jsx("p", {
          className: "project-description",
          children: d.description,
        }),
        g.jsx("div", {
          className: "tags",
          children: d.tags.map((_) => g.jsx("span", { children: _ }, _)),
        }),
        g.jsx("div", { className: "notes-divider" }),
        g.jsx("h4", { children: "Inside the build" }),
        g.jsx("p", { className: "project-detail", children: d.detail }),
      ],
    })
  );
}
function og({ selected: d, hasInteracted: E, onNext: N }) {
  const s = Rl.findIndex((_) => _.id === d);
  return g.jsxs("aside", {
    className: "field-notes",
    "aria-labelledby": `project-title-${d}`,
    children: [
      g.jsxs("div", {
        className: "notes-top",
        children: [
          g.jsx("span", { className: "eyebrow", children: "SHIP’S LOG" }),
          g.jsxs("span", {
            id: "project-index",
            children: ["0", s + 1, " / 05"],
          }),
        ],
      }),
      g.jsx("div", {
        className: "notes-stack",
        children: Rl.map((_) =>
          g.jsx(sg, { project: _, active: _.id === d, shouldAnimate: E }, _.id),
        ),
      }),
      g.jsxs("div", {
        className: "notes-footer",
        children: [
          g.jsx("span", {
            id: "island-name",
            className: "island-name-stack",
            children: Rl.map((_) =>
              g.jsx(
                "span",
                {
                  "aria-hidden": _.id !== d,
                  style: { visibility: _.id === d ? "visible" : "hidden" },
                  children: `LANDED AT ${_.island.toUpperCase()}`,
                },
                _.id,
              ),
            ),
          }),
          g.jsx("button", {
            id: "next-island",
            "aria-label": "Explore the next project island",
            onClick: N,
            children: "Next island →",
          }),
        ],
      }),
    ],
  });
}
const ps = 99,
  Ms = 1440 * 60 * 1e3,
  Ds = "palomo.zoro-quotes.v1",
  rg = "https://api.animechan.io/v1/quotes/random?character=Roronoa%20Zoro";
function dg({
  storage: d,
  fetchQuote: E = globalThis.fetch,
  now: N = Date.now,
  locks: s,
} = {}) {
  let _ = Promise.resolve();
  function j() {
    const A = d.getItem(Ds);
    let y;
    try {
      y = A ? JSON.parse(A) : {};
    } catch {
      y = {};
    }
    const M = Array.isArray(y?.quotes)
        ? [
            ...new Set(
              y.quotes
                .filter((zt) => typeof zt == "string" && zt.trim())
                .map((zt) => zt.slice(0, 2500)),
            ),
          ].slice(-50)
        : [],
      q = Number.isFinite(y?.windowStartedAt) ? y.windowStartedAt : null,
      yt = q !== null && N() < q + Ms;
    return {
      windowStartedAt: yt ? q : null,
      requests:
        yt && Number.isInteger(y.requests)
          ? Math.min(ps, Math.max(0, y.requests))
          : 0,
      blockedUntil:
        Number.isFinite(y?.blockedUntil) && y.blockedUntil > N()
          ? y.blockedUntil
          : 0,
      quotes: M,
    };
  }
  function W(A) {
    d.setItem(Ds, JSON.stringify(A));
  }
  function nt(A) {
    return {
      remaining: Math.max(0, ps - A.requests),
      resetsAt: Math.max(
        A.blockedUntil,
        A.windowStartedAt === null ? 0 : A.windowStartedAt + Ms,
      ),
      paused: A.requests >= ps || A.blockedUntil > N(),
    };
  }
  function V(A, y) {
    const M = A.quotes.length
      ? A.quotes[Math.floor(Math.random() * A.quotes.length)]
      : null;
    return { quote: M, source: M ? "saved" : "none", reason: y, ...nt(A) };
  }
  async function Q() {
    let A;
    try {
      if (((A = j()), nt(A).paused)) return V(A, "limit");
      ((A.windowStartedAt ??= N()), (A.requests += 1), W(A));
    } catch {
      return {
        quote: null,
        source: "none",
        reason: "storage",
        remaining: 0,
        resetsAt: 0,
        paused: !0,
      };
    }
    try {
      const y = await E(rg, { signal: AbortSignal.timeout(7e3) });
      if (y.status === 429) {
        const yt = y.headers?.get("Retry-After"),
          zt =
            yt && /^\d+(\.\d+)?$/.test(yt)
              ? N() + Number(yt) * 1e3
              : Date.parse(yt || "");
        return (
          (A.blockedUntil = Math.max(
            A.windowStartedAt + Ms,
            Number.isFinite(zt) ? zt : 0,
          )),
          W(A),
          V(A, "limit")
        );
      }
      if (!y.ok) throw new Error("Quote service unavailable");
      const { data: M } = await y.json();
      if (
        M?.character?.name !== "Roronoa Zoro" ||
        M?.anime?.name !== "One Piece" ||
        typeof M.content != "string" ||
        !M.content.trim()
      )
        throw new Error("Unexpected quote");
      const q = M.content.trim().slice(0, 2500);
      A.quotes = [...new Set([...A.quotes, q])].slice(-50);
      try {
        W(A);
      } catch {}
      return { quote: q, source: "live", reason: null, ...nt(A) };
    } catch {
      return V(A, "unavailable");
    }
  }
  return {
    getQuote() {
      const A = () => (s?.request ? s.request(Ds, Q) : Q()),
        y = _.then(A, A);
      return ((_ = y.catch(() => {})), y);
    },
    getStatus() {
      try {
        return nt(j());
      } catch {
        return { remaining: 0, resetsAt: 0, paused: !0, reason: "storage" };
      }
    },
  };
}
const mg = "RORONOA ZORO · RANDOM QUOTE ↗";
function hg(d) {
  const E = Math.max(1, Math.ceil((d - Date.now()) / 6e4)),
    N = Math.floor(E / 60);
  return `${N ? `${N}h ` : ""}${E % 60}m`;
}
function vg() {
  let d;
  try {
    d = window.localStorage;
  } catch {}
  return dg({ storage: d, locks: navigator.locks });
}
function yg() {
  const [d] = Yt.useState(vg),
    [E, N] = Yt.useState("Click for a word from the swordsman."),
    [s, _] = Yt.useState(mg),
    [j, W] = Yt.useState(!1),
    [nt, V] = Yt.useState(0),
    Q = Yt.useRef(!1),
    A = Yt.useRef(!0);
  function y() {
    const q = d.getStatus();
    _((yt) =>
      q.reason === "storage"
        ? "ENABLE LOCAL STORAGE TO FETCH QUOTES"
        : q.paused
          ? `LIVE QUOTES RESUME IN ${hg(q.resetsAt)} · CLICK FOR SAVED QUOTES`
          : yt.includes("RESUME IN")
            ? "LIVE QUOTES READY · CLICK ZORO ↗"
            : yt,
    );
  }
  Yt.useEffect(() => {
    ((A.current = !0),
      y(),
      window.addEventListener("storage", y),
      window.addEventListener("focus", y));
    const q = window.setInterval(y, 6e4);
    return () => {
      ((A.current = !1),
        window.removeEventListener("storage", y),
        window.removeEventListener("focus", y),
        window.clearInterval(q));
    };
  }, [d]);
  async function M() {
    if (!Q.current) {
      ((Q.current = !0),
        W(!0),
        V((q) => (q + 1) % 4),
        N("A word from the swordsman…"));
      try {
        const q = await d.getQuote();
        if (!A.current) return;
        (N(
          q.quote
            ? `“${q.quote}”`
            : q.reason === "limit"
              ? "Zoro is resting. Fresh quotes return after the reset."
              : q.reason === "storage"
                ? "Enable local storage to fetch and save Zoro quotes."
                : "Zoro took a wrong turn. Try another quote in a moment.",
        ),
          _(
            q.source === "live"
              ? "ZORO · VIA ANIMECHAN · CLICK FOR ANOTHER ↗"
              : q.source === "saved"
                ? "ZORO · SAVED QUOTE · CLICK FOR ANOTHER ↗"
                : "QUOTE SERVICE UNAVAILABLE · TRY AGAIN ↗",
          ),
          y());
      } finally {
        ((Q.current = !1), A.current && W(!1));
      }
    }
  }
  return { quote: E, hint: s, busy: j, pose: nt, getQuote: M };
}
function gg() {
  return g.jsx("svg", {
    viewbox: "0 0 100 110",
    role: "img",
    "aria-label":
      "Original pixel art of a green-haired swordsman inspired by Zoro",
    shapeRendering: "crispEdges",
    children: g.jsxs("g", {
      className: "pirate",
      children: [
        g.jsx("path", { fill: "#405b43", d: "M34 13h30v6h7v19H30V20h4z" }),
        g.jsx("path", { fill: "#709264", d: "M34 13h8V8h8v5h14v8H34z" }),
        g.jsx("path", { fill: "#dab68b", d: "M34 29h32v25H39v-6h-5z" }),
        g.jsx("path", { fill: "#405b43", d: "M34 27h32v6H34z" }),
        g.jsx("path", { fill: "#292925", d: "M43 36h5v3h-5zm15 0h5v3h-5z" }),
        g.jsx("path", { fill: "#a44235", d: "M56 34h2v11h-2z" }),
        g.jsx("path", { fill: "#e2c659", d: "M30 38h3v4h-3zm0 7h3v4h-3z" }),
        g.jsx("path", { fill: "#eeece5", d: "M31 54h41v30H27V60h4z" }),
        g.jsx("path", {
          fill: "#dab68b",
          d: "M41 54h20v10H41zM20 61h9v24h-9zm52 0h9v24h-9z",
        }),
        g.jsx("path", { fill: "#405b43", d: "M31 73h41v10H31z" }),
        g.jsx("path", {
          fill: "#303c32",
          d: "M31 83h18v19H31zm24 0h17v19H55z",
        }),
        g.jsx("path", { fill: "#292925", d: "M27 99h22v7H27zm28 0h21v7H55z" }),
        g.jsxs("g", {
          className: "sword",
          children: [
            g.jsx("path", { fill: "#b6bdb5", d: "M6 26h4v47H6z" }),
            g.jsx("path", { fill: "#f8faf4", d: "M6 26h2v47H6z" }),
            g.jsx("path", { fill: "#b89d54", d: "M1 73h14v4H1z" }),
            g.jsx("path", { fill: "#4c3f51", d: "M6 77h4v14H6z" }),
          ],
        }),
        g.jsxs("g", {
          transform: "translate(78 0)",
          className: "sword",
          children: [
            g.jsx("path", { fill: "#b6bdb5", d: "M6 26h4v47H6z" }),
            g.jsx("path", { fill: "#f8faf4", d: "M6 26h2v47H6z" }),
            g.jsx("path", { fill: "#b89d54", d: "M1 73h14v4H1z" }),
            g.jsx("path", { fill: "#4c3f51", d: "M6 77h4v14H6z" }),
          ],
        }),
        g.jsx("path", { fill: "#c9cec5", d: "M21 45h58v3H21z" }),
        g.jsx("path", { fill: "#b89d54", d: "M76 41h3v11h-3z" }),
        g.jsx("path", { fill: "#4c3f51", d: "M79 45h14v3H79z" }),
      ],
    }),
  });
}
function Sg() {
  const { quote: d, hint: E, busy: N, pose: s, getQuote: _ } = yg();
  return g.jsxs("button", {
    className: "sidekick",
    id: "sidekick",
    "aria-label": "Get a random Roronoa Zoro quote",
    "aria-busy": N || void 0,
    "data-pose": s || void 0,
    style: { "--wander": `${[0, -18, 24, -8][s]}px` },
    onClick: _,
    children: [
      g.jsx("span", {
        className: "sidekick-label",
        children: "THE UNOFFICIAL NAVIGATOR",
      }),
      g.jsx(gg, {}),
      g.jsx("span", {
        className: "sidekick-line",
        id: "pirate-line",
        "aria-live": "polite",
        children: d,
      }),
      g.jsx("span", { className: "sidekick-hint", children: E }),
    ],
  });
}
function Tg({ onSelectIsland: d }) {
  const [E, N] = Yt.useState(Rl[0].id),
    [s, _] = Yt.useState(() => new Set([Rl[0].id])),
    [j, W] = Yt.useState(!1),
    [nt, V] = Yt.useState("");
  function Q(y) {
    const M = Rl.find((q) => q.id === y);
    (N(y),
      _((q) => new Set([...q, y])),
      y !== E && W(!0),
      d(M.island),
      V(`Exploring ${M.island}. ${M.title}. Field notes updated.`));
  }
  function A() {
    const y = Rl.findIndex((M) => M.id === E);
    Q(Rl[(y + 1) % Rl.length].id);
  }
  return g.jsxs("section", {
    id: "work",
    className: "wrap voyage",
    children: [
      g.jsx(Ry, {}),
      g.jsxs("div", {
        className: "chart-layout",
        id: "project-map",
        children: [
          g.jsx(Hy, { selected: E, visited: s, onSelect: Q }),
          g.jsx(og, { selected: E, hasInteracted: j, onNext: A }),
        ],
      }),
      g.jsxs("div", {
        className: "voyage-bottom",
        children: [
          g.jsxs("div", {
            className: "project-index",
            "aria-label": "Project list",
            children: [
              g.jsx("span", {
                className: "eyebrow",
                children: "TAKE THE DIRECT ROUTE",
              }),
              Rl.map((y, M) =>
                g.jsxs(
                  "button",
                  {
                    "data-project": y.id,
                    "aria-pressed": E === y.id,
                    onClick: () => Q(y.id),
                    children: [
                      g.jsxs("span", { children: ["0", M + 1] }),
                      " ",
                      y.shortTitle,
                      " ",
                      g.jsx("span", { children: "↗" }),
                    ],
                  },
                  y.id,
                ),
              ),
            ],
          }),
          g.jsx("div", { className: "crew-note", children: g.jsx(Sg, {}) }),
        ],
      }),
      g.jsx("div", {
        id: "navigation-status",
        className: "sr-only",
        role: "status",
        children: nt,
      }),
    ],
  });
}
function Eg() {
  return g.jsx("section", {
    id: "about",
    className: "about",
    children: g.jsxs("div", {
      className: "wrap about-grid",
      children: [
        g.jsxs("div", {
          children: [
            g.jsx("span", {
              className: "eyebrow",
              children: "MEET THE DEVELOPER",
            }),
            g.jsxs("h2", {
              children: [
                "Learning by",
                g.jsx("br", {}),
                g.jsx("span", { className: "serif", children: "building." }),
              ],
            }),
            g.jsxs("figure", {
              className: "portrait",
              children: [
                g.jsx("img", {
                  src: "assets/christian-palomo-portrait.png",
                  alt: "Christian Palomo smiling",
                  width: "1086",
                  height: "1448",
                  loading: "lazy",
                  decoding: "async",
                }),
                g.jsxs("figcaption", {
                  children: [
                    " ",
                    "Christian Palomo ",
                    g.jsx("span", { children: "University of Houston" }),
                  ],
                }),
              ],
            }),
          ],
        }),
        g.jsxs("div", {
          className: "about-copy",
          children: [
            g.jsxs("p", {
              children: [
                " ",
                "I’m Christian, a computer science student at the University of Houston, working toward my B.S. in December 2027.",
                " ",
              ],
            }),
            g.jsxs("p", {
              children: [
                " ",
                "My projects span web applications, image processing, and C++ games. I enjoy understanding how things work, from implementing an algorithm from scratch to putting together a useful interface.",
                " ",
              ],
            }),
            g.jsxs("p", {
              children: [
                " ",
                "I’m also part of SHPE’s Web Development Committee. Alongside school, I work at H-E-B, where clear communication, teamwork, and a steady pace matter every day.",
                " ",
              ],
            }),
            g.jsxs("div", {
              className: "education",
              children: [
                g.jsx("span", { className: "dot" }),
                g.jsxs("div", {
                  children: [
                    g.jsx("strong", { children: "University of Houston" }),
                    g.jsx("span", {
                      children:
                        "B.S. Computer Science · Expected December 2027",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function bg() {
  return g.jsxs("section", {
    className: "wrap skills section",
    children: [
      g.jsxs("div", {
        className: "section-heading",
        children: [
          g.jsx("h2", { children: "My toolkit" }),
          g.jsx("span", { children: "TOOLS I WORK WITH" }),
        ],
      }),
      g.jsxs("div", {
        className: "skill-row",
        children: [
          g.jsx("span", { children: "01 / LANGUAGES" }),
          g.jsx("p", {
            children: "Python · JavaScript · C++ · C · SQL · HTML & CSS",
          }),
        ],
      }),
      g.jsxs("div", {
        className: "skill-row",
        children: [
          g.jsx("span", { children: "02 / FRAMEWORKS & LIBRARIES" }),
          g.jsx("p", {
            children: "React · Node.js · Express.js · OpenCV · NumPy",
          }),
        ],
      }),
      g.jsxs("div", {
        className: "skill-row",
        children: [
          g.jsx("span", { children: "03 / PLATFORMS & TOOLS" }),
          g.jsxs("p", {
            children: [
              " ",
              "Git & GitHub · Firebase · MySQL · MySQL Workbench · Linux · Netlify",
              " ",
            ],
          }),
        ],
      }),
    ],
  });
}
function zg() {
  return g.jsxs("section", {
    id: "contact",
    className: "wrap contact",
    children: [
      g.jsxs("div", {
        className: "contact-copy",
        children: [
          g.jsx("div", {
            className: "eyebrow",
            children: "HAVE SOMETHING IN MIND?",
          }),
          g.jsxs("h2", {
            children: [
              " ",
              "Let’s build",
              g.jsx("br", {}),
              g.jsxs("a", {
                href: "mailto:christianpalomo65@gmail.com",
                children: [
                  g.jsx("span", { className: "serif", children: "something." }),
                  " ↗",
                ],
              }),
            ],
          }),
          g.jsxs("div", {
            className: "contact-links",
            children: [
              g.jsx("a", {
                href: "mailto:christianpalomo65@gmail.com",
                children: "christianpalomo65@gmail.com ↗",
              }),
              g.jsx("a", {
                href: "https://www.linkedin.com/in/christian-palomo-437a9a2a8/",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "LinkedIn ↗",
              }),
            ],
          }),
        ],
      }),
      g.jsx("figure", {
        className: "crew-banner",
        children: g.jsx("img", {
          src: "assets/straw-hat-crew-farewell.png",
          alt: "The Straw Hat crew raising their arms together, showing their marks of friendship",
          width: "2938",
          height: "1378",
          decoding: "async",
        }),
      }),
    ],
  });
}
function Og() {
  return g.jsxs("footer", {
    className: "wrap",
    children: [
      g.jsx("span", { children: "© 2026 Christian Palomo" }),
      g.jsxs("span", {
        children: [
          "Still charting what’s next. ·",
          " ",
          g.jsx("a", {
            href: "https://pngdownload.io/png-image/thousand-sunny-one-piece-pirate-ship-straw-hat-crew-ship-transparent-image/",
            target: "_blank",
            rel: "noopener noreferrer",
            children: "Sunny image source ↗",
          }),
        ],
      }),
      g.jsx("a", { href: "#", children: "Back to the desk ↑" }),
    ],
  });
}
function Ag() {
  const [d, E] = Yt.useState(!1),
    [N, s] = Yt.useState("Water Seven");
  return (
    Yt.useEffect(() => {
      document.body.classList.toggle("night", d);
    }, [d]),
    Yt.useEffect(() => {
      document
        .getElementById(window.location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    }, []),
    g.jsxs(g.Fragment, {
      children: [
        g.jsx(My, {
          night: d,
          onToggleTheme: () => E((_) => !_),
          onNavigate: s,
        }),
        g.jsxs("main", {
          children: [
            g.jsx(Dy, { bearingLabel: N }),
            g.jsx(Tg, { onSelectIsland: s }),
            g.jsx(Eg, {}),
            g.jsx(bg, {}),
            g.jsx(zg, {}),
          ],
        }),
        g.jsx(Og, {}),
      ],
    })
  );
}
_y.createRoot(document.getElementById("root")).render(g.jsx(Ag, {}));
