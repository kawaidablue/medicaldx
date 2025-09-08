(this["webpackJsonpmedicaldx.academy"] =
  this["webpackJsonpmedicaldx.academy"] || []).push([
  [0],
  [
    ,
    ,
    function (e, s, c) {
      e.exports = {
        SideDrawer: "SideDrawer_SideDrawer__2pzDr",
        NavItems: "SideDrawer_NavItems__20DXT",
        Nav: "SideDrawer_Nav__3RXL1",
        Open: "SideDrawer_Open__3nCBs",
        Close: "SideDrawer_Close__2WkPj",
        Logo: "SideDrawer_Logo__3Mh3_",
      };
    },
    ,
    ,
    function (e, s, c) {
      e.exports = { Backdrop: "Backdrop_Backdrop__Vem4f" };
    },
    ,
    ,
    ,
    ,
    function (e, s, c) {},
    function (e, s, c) {},
    ,
    function (e, s, c) {},
    function (e, s, c) {
      "use strict";
      c.r(s);
      var t = c(1),
        a = c.n(t),
        i = c(4),
        n = c.n(i),
        r = (c(10), c(11), c(2)),
        l = c.n(r),
        d = c(5),
        j = c.n(d),
        o = c(0);
      var b = (e) => {
        let { show: s, hide: c } = e;
        return s
          ? Object(o.jsx)("div", { className: j.a.Backdrop, onClick: c })
          : null;
      };
      var m = (e) => {
        let s = [l.a.SideDrawer, l.a.Close];
        return (
          e.show && (s[1] = l.a.Open),
          Object(o.jsxs)(a.a.Fragment, {
            children: [
              Object(o.jsx)(b, { hide: e.hide, show: e.show }),
              Object(o.jsx)("div", {
                className: s.join(" "),
                children: Object(o.jsxs)("nav", {
                  className: l.a.Nav,
                  children: [
                    Object(o.jsx)("div", {
                      className: l.a.NavItems,
                      children: "Home",
                    }),
                    Object(o.jsx)("div", {
                      onClick: e.clicked,
                      className: l.a.NavItems,
                      children: "About Us",
                    }),
                    Object(o.jsx)("div", {
                      onClick: e.clicked,
                      className: l.a.NavItems,
                      children: "Services",
                    }),
                    Object(o.jsx)("div", {
                      onClick: e.clicked,
                      className: l.a.NavItems,
                      children: "Contact Us",
                    }),
                    Object(o.jsx)("div", {
                      onClick: e.clicked,
                      className: l.a.NavItems,
                      children: "Blog",
                    }),
                  ],
                }),
              }),
            ],
          })
        );
      };
      c(13);
      var h = (e) => {
        let {
          subTitle: s = "",
          image: c = "/rehabilitation.png",
          title: t = "",
          instructor: a = "",
          sub: i = "",
        } = e;
        return Object(o.jsx)("div", {
          className: "box",
          children: Object(o.jsxs)("div", {
            className: "content",
            children: [
              Object(o.jsx)("div", { className: "title-small", children: s }),
              Object(o.jsx)("div", {
                style: {
                  display: "flex",
                  justifyContent: "center",
                  margin: "5% 0",
                },
                children: Object(o.jsx)("img", { src: c, alt: t, width: 170 }),
              }),
              Object(o.jsxs)("div", {
                className: "title",
                children: [t, " \u5411\u3051"],
              }),
              Object(o.jsx)("div", { className: "instructor", children: a }),
              Object(o.jsx)("div", { className: "sub", children: i }),
            ],
          }),
        });
      };
      var O = () => {
        const [e, s] = Object(t.useState)(!1),
          [c, a] = Object(t.useState)({ show: !1, content: "" }),
          i = () => {
            a({ show: !1, content: "" });
          },
          [n, r] = Object(t.useState)(null);
        return (
          Object(t.useEffect)(() => {
            fetch("/media-data.json")
              .then((e) => {
                if (!e.ok) throw new Error("Network response was not ok");
                return e.json();
              })
              .then((e) => {
                r(e);
              })
              .catch((e) => {
                console.error(
                  "\u30c7\u30fc\u30bf\u306e\u53d6\u5f97\u306b\u5931\u6557\u3057\u307e\u3057\u305f:",
                  e
                );
              });
          }, []),
          null === n
            ? Object(o.jsx)("div", {
                children:
                  "\u30c7\u30fc\u30bf\u3092\u8aad\u307f\u8fbc\u307f\u4e2d\u3067\u3059...",
              })
            : Object(o.jsxs)("div", {
                className: "App",
                children: [
                  Object(o.jsx)(m, {
                    clicked: () => {
                      s(!1);
                    },
                    hide: () => {
                      s(!e);
                    },
                    show: e,
                  }),
                  Object(o.jsx)("div", {
                    className: "top-container",
                    children: Object(o.jsxs)("div", {
                      className: "top-container__left",
                      children: [
                        Object(o.jsxs)("nav", {
                          className: "nav",
                          children: [
                            Object(o.jsx)("div", {
                              className: "logo",
                              children:
                                "\u533b\u7642DX\u5b9f\u8df5\u8b1b\u5ea7",
                            }),
                            Object(o.jsxs)("div", {
                              className: "nav-items",
                              children: [
                                Object(o.jsx)("a", {
                                  className: "nav-item hover-lift",
                                  href: "#courses",
                                  children: "\u8b1b\u5ea7\u4e00\u89a7",
                                }),
                                Object(o.jsx)("a", {
                                  className: "nav-item hover-lift",
                                  href: "#pricing",
                                  children: "\u6599\u91d1\u30d7\u30e9\u30f3",
                                }),
                                Object(o.jsx)("a", {
                                  href: "https://tomihiro.biz/e-contact/", // ← お問い合わせ
                                  className: "nav-item hover-lift",
                                  children: "お問い合わせ",
                                }),
                              ],
                            }),
                          ],
                        }),
                        Object(o.jsxs)("div", {
                          className: "content",
                          children: [
                            Object(o.jsxs)("div", {
                              className: "inner",
                              children: [
                                Object(o.jsxs)("div", {
                                  className: "update",
                                  children: [
                                    Object(o.jsx)("div", {
                                      className: "new",
                                      children: "New",
                                    }),
                                    Object(o.jsx)("div", {
                                      className: "latest",
                                      children:
                                        "\u5404\u8b1b\u5ea7\u5168\uff11\uff10\u56de\uff01 Udemy \u53d7\u8b1b\u8005\u52df\u96c6\u4e2d\uff01\uff01",
                                    }),
                                  ],
                                }),
                                Object(o.jsxs)("h1", {
                                  className: "title",
                                  children: [
                                    "e - \u30e9\u30fc\u30cb\u30f3\u30b0",
                                    Object(o.jsx)("br", {}),
                                    "\u533b\u7642DX\u5b9f\u8df5\u8b1b\u5ea7",
                                  ],
                                }),
                                Object(o.jsxs)("div", {
                                  className: "sub",
                                  children: [
                                    "\u30b9\u30de\u30db\u3067\u9699\u9593\u6642\u9593\u306b\u5b66\u3079\u308b\u533b\u7642DX\u5b9f\u8df5\u8b1b\u5ea7\u3002",
                                    Object(o.jsx)("br", {}),
                                    "\u30ea\u30cf\u30d3\u30ea\u30fb\u770b\u8b77\u30fb\u533b\u7642\u4e8b\u52d9\u306a\u3069 7\u3064\u306e\u5c02\u9580\u8077\u5411\u3051\u8b1b\u5ea7\u3092\u3054\u7528\u610f\u3002\u57fa\u790e\u304b\u3089\u5b9f\u8df5\u307e\u3067\u6bb5\u968e\u7684\u306b\u5b66\u7fd2\u3067\u304d\u307e\u3059\u3002",
                                  ],
                                }),
                                Object(o.jsx)("a", {
                                  href: n.udemy_url,
                                  children: Object(o.jsx)("button", {
                                    className: "button get",
                                    children:
                                      "Udemy\u3067\u53d7\u8b1b\u958b\u59cb\uff01",
                                  }),
                                }),
                              ],
                            }),
                            Object(o.jsx)("div", { className: "hero-image" }),
                          ],
                        }),
                        Object(o.jsx)("div", { className: "fill-circle" }),
                      ],
                    }),
                  }),
                  c.show &&
                    Object(o.jsx)("div", {
                      className: "modal-overlay",
                      onClick: i,
                      children: Object(o.jsxs)("div", {
                        className: "modal-content",
                        onClick: (e) => e.stopPropagation(),
                        children: [
                          Object(o.jsxs)("div", {
                            className: "modal-header",
                            children: [
                              Object(o.jsx)("h3", {
                                children: c.content.title,
                              }),
                              Object(o.jsx)("span", {
                                className: "close-btn",
                                onClick: i,
                                children: "\xd7",
                              }),
                            ],
                          }),
                          Object(o.jsxs)("div", {
                            className: "modal-body",
                            children: [
                              Object(o.jsx)("div", {
                                className: "instructor",
                                children: c.content.instructor,
                              }),
                              c.content.sections.map((e, s) =>
                                Object(o.jsxs)(
                                  "div",
                                  {
                                    className: "section",
                                    children: [
                                      Object(o.jsx)("h4", {
                                        className: "section-title",
                                        children: e.title,
                                      }),
                                      Object(o.jsx)("ul", {
                                        className: "section-list",
                                        children: e.items.map((e, s) =>
                                          Object(o.jsx)(
                                            "li",
                                            { children: e },
                                            s
                                          )
                                        ),
                                      }),
                                    ],
                                  },
                                  s
                                )
                              ),
                            ],
                          }),
                        ],
                      }),
                    }),
                  Object(o.jsxs)("div", {
                    id: "courses",
                    className: "services-container",
                    children: [
                      Object(o.jsxs)("div", {
                        className: "texts",
                        children: [
                          Object(o.jsx)("div", {
                            className: "title-small",
                            children: "\u8b1b\u5ea7\u4e00\u89a7",
                          }),
                          Object(o.jsx)("div", {
                            className: "title",
                            children:
                              "\uff3c \u9078\u3079\u308b\u51687\u8b1b\u5ea7 \uff0f",
                          }),
                          Object(o.jsx)("div", {
                            className: "sub",
                            children:
                              "\u3042\u306a\u305f\u306e\u8077\u7a2e\u306b\u7279\u5316\u3057\u305f\u30ab\u30ea\u30ad\u30e5\u30e9\u30e0\u3067\u52b9\u7387\u7684\u306b\u30b9\u30ad\u30eb\u30a2\u30c3\u30d7\u3002 \u5404\u8b1b\u5ea710\u56de\u306e\u52d5\u753b\u3067\u57fa\u790e\u304b\u3089\u5b9f\u8df5\u307e\u3067\u6bb5\u968e\u7684\u306b\u5b66\u7fd2\u3067\u304d\u307e\u3059\u3002",
                          }),
                        ],
                      }),
                      Object(o.jsxs)("div", {
                        className: "boxes",
                        children: [
                          Object(o.jsx)(h, {
                            subTitle:
                              "e-\u30e9\u30fc\u30cb\u30f3\u30b0\u8b1b\u5ea7",
                            image: "/rehabilitation.png",
                            title:
                              "\u30ea\u30cf\u30d3\u30ea\u30c6\u30fc\u30b7\u30e7\u30f3\u5c02\u9580\u8077\uff08PT\u30fbOT\u30fbST\uff09",
                            instructor:
                              "\u8b1b\u5e2b\uff1a\u5c0f\u6797\u4e3b\u5df3\u5b8f\uff08\u5408\u540c\u4f1a\u793e\u571f\u5df3\u5b8fCEO\uff09",
                            sub: "DX\u63a8\u9032\u306e\u5fc5\u8981\u6027\u3092\u611f\u3058\u3066\u3044\u308b\u65b9\u3001\u30c7\u30b8\u30bf\u30eb\u6280\u8853\u306e\u9032\u5316\u306b\u9069\u5fdc\u3057\u305f\u3044\u5c02\u9580\u8077\u306b\u304a\u3059\u3059\u3081\u3002",
                          }),
                          Object(o.jsx)(h, {
                            subTitle:
                              "e-\u30e9\u30fc\u30cb\u30f3\u30b0\u8b1b\u5ea7",
                            image: "/medical-related.png",
                            title:
                              "\u533b\u7642\u95a2\u9023\u30b5\u30fc\u30d3\u30b9",
                            instructor:
                              "\u8b1b\u5e2b\uff1a\u5c0f\u6797\u4e3b\u5df3\u5b8f\uff08\u5408\u540c\u4f1a\u793e\u571f\u5df3\u5b8fCEO\uff09",
                            sub: "\u30b1\u30fc\u30bf\u30ea\u30f3\u30b0\u3001\u533b\u7642\u7528\u54c1\u3001\u30ea\u30cd\u30f3\u30b5\u30d7\u30e9\u30a4\u7b49 \u533b\u7642\u95a2\u9023\u4e8b\u696d\u8005\u5411\u3051DX\u5b9f\u8df5\u3002",
                          }),
                        ],
                      }),
                      Object(o.jsxs)("div", {
                        className: "boxes",
                        children: [
                          Object(o.jsx)(h, {
                            subTitle:
                              "e-\u30e9\u30fc\u30cb\u30f3\u30b0\u8b1b\u5ea7",
                            image: "/nursing-management.png",
                            title: "\u770b\u8b77\u7ba1\u7406\u8077",
                            instructor:
                              "講師：小林主巳宏（合同会社土巳宏CEO）\n講師：松井久美子（杏林大学医学部附属杉並病院副看護部長）",
                            sub: "\u770b\u8b77\u73fe\u5834\u306eDX\u5316\u3067\u54c1\u8cea\u5411\u4e0a\u3068\u52b9\u7387\u5316\u3092\u5b9f\u73fe\u3002 \u30c7\u30b8\u30bf\u30eb\u30b9\u30ad\u30eb\u3092\u8eab\u306b\u3064\u3051\u305f\u3044\u7ba1\u7406\u8077\u306b\u304a\u3059\u3059\u3081\u3002",
                          }),
                          Object(o.jsx)(h, {
                            subTitle:
                              "e-\u30e9\u30fc\u30cb\u30f3\u30b0\u8b1b\u5ea7",
                            image: "/medical-office-administration.png",
                            title: "\u533b\u7642\u4e8b\u52d9\u8077",
                            instructor:
                              "\u8b1b\u5e2b\uff1a\u5c0f\u6797\u4e3b\u5df3\u5b8f\uff08\u5408\u540c\u4f1a\u793e\u571f\u5df3\u5b8fCEO\uff09",
                            sub: "\u30ec\u30bb\u30d7\u30c8\u696d\u52d9\u304b\u3089\u8acb\u6c42\u7ba1\u7406\u307e\u3067\u3001 \u533b\u7642\u4e8b\u52d9\u306e\u30c7\u30b8\u30bf\u30eb\u5316\u3067\u52b9\u7387\u5316\u3092\u56f3\u308a\u305f\u3044\u65b9\u5411\u3051\u3002",
                          }),
                          Object(o.jsx)(h, {
                            subTitle:
                              "e-\u30e9\u30fc\u30cb\u30f3\u30b0\u8b1b\u5ea7",
                            image: "/care-management.png",
                            title: "\u4ecb\u8b77\u7ba1\u7406\u8077",
                            instructor:
                              "\u8b1b\u5e2b\uff1a\u5c0f\u6797\u4e3b\u5df3\u5b8f\uff08\u5408\u540c\u4f1a\u793e\u571f\u5df3\u5b8fCEO\uff09",
                            sub: "\u4ecb\u8b77\u73fe\u5834\u3067\u306e\u30c7\u30b8\u30bf\u30eb\u6d3b\u7528\u3068\u52b9\u7387\u7684\u306a \u30b1\u30a2\u30de\u30cd\u30b8\u30e1\u30f3\u30c8\u624b\u6cd5\u3092\u7fd2\u5f97\u3002",
                          }),
                        ],
                      }),
                      Object(o.jsxs)("div", {
                        className: "boxes",
                        children: [
                          Object(o.jsx)(h, {
                            subTitle:
                              "e-\u30e9\u30fc\u30cb\u30f3\u30b0\u8b1b\u5ea7",
                            image: "/medical-care-coordination.png",
                            title: "\u533b\u4ecb\u9023\u643a\u8077",
                            instructor:
                              "\u8b1b\u5e2b\uff1a\u5c0f\u6797\u4e3b\u5df3\u5b8f\uff08\u5408\u540c\u4f1a\u793e\u571f\u5df3\u5b8fCEO\uff09",
                            sub: "\u533b\u7642\u3068\u4ecb\u8b77\u306e\u9023\u643a\u5f37\u5316\u3002 \u60c5\u5831\u5171\u6709\u30c4\u30fc\u30eb\u3068\u52b9\u7387\u7684\u306a\u9023\u643a\u696d\u52d9\u3002",
                          }),
                          Object(o.jsx)(h, {
                            subTitle:
                              "e-\u30e9\u30fc\u30cb\u30f3\u30b0\u8b1b\u5ea7",
                            image: "/hospital-administrator.png",
                            title: "\u75c5\u9662\u4e8b\u52d9\u9577",
                            instructor:
                              "\u8b1b\u5e2b\uff1a\u5c0f\u6797\u4e3b\u5df3\u5b8f\uff08\u5408\u540c\u4f1a\u793e\u571f\u5df3\u5b8fCEO\uff09",
                            sub: "\u75c5\u9662\u5168\u4f53\u306eDX\u63a8\u9032\u3068\u52b9\u7387\u7684\u306a \u7d44\u7e54\u904b\u55b6\u624b\u6cd5\u3092\u5b66\u7fd2\u3002",
                          }),
                        ],
                      }),
                    ],
                  }),
                  Object(o.jsx)("div", {
                    id: "pricing",
                    className: "pricing-container",
                    children: Object(o.jsxs)("div", {
                      className: "pricing-content",
                      children: [
                        Object(o.jsx)("div", {
                          className: "title-small",
                          children: "\u6599\u91d1\u30d7\u30e9\u30f3",
                        }),
                        Object(o.jsxs)("div", {
                          className: "title",
                          children: [
                            "\u57fa\u790e\u304b\u3089\u5b9f\u8df5\u307e\u3067",
                            Object(o.jsx)("br", {}),
                            "\u6bb5\u968e\u7684\u306b\u5b66\u7fd2",
                          ],
                        }),
                        Object(o.jsx)("div", {
                          className: "sub",
                          children:
                            "\u5404\u8b1b\u5ea7\u306f\u57fa\u790e\u7de8\uff085\u56de\uff09\u3068\u5b9f\u8df5\u7de8\uff085\u56de\uff09\u306e\u8a0810\u56de\u69cb\u6210\u3002Udemy\u3067\u53d7\u8b1b\u3067\u304d\u307e\u3059\u3002\u671f\u9593\u4e2d\u306f\u4f55\u5ea6\u3067\u3082\u5229\u7528\u53ef\u80fd\u3067\u3059\u3002",
                        }),
                        Object(o.jsxs)("div", {
                          className: "pricing-cards",
                          children: [
                            Object(o.jsxs)("div", {
                              className: "pricing-card basic",
                              children: [
                                Object(o.jsxs)("div", {
                                  className: "card-header",
                                  children: [
                                    Object(o.jsx)("h3", {
                                      children: "\u57fa\u790e\u7de8",
                                    }),
                                    Object(o.jsx)("div", {
                                      className: "lessons",
                                      children: "\u51685\u56de",
                                    }),
                                  ],
                                }),
                                Object(o.jsx)("div", {
                                  className: "price",
                                  children: Object(o.jsx)("span", {
                                    className: "amount",
                                    children: "27,800\u5186",
                                  }),
                                }),
                                Object(o.jsxs)("div", {
                                  className: "features",
                                  children: [
                                    Object(o.jsx)("div", {
                                      className: "feature",
                                      children:
                                        "\u2713 \u57fa\u672c\u6982\u5ff5\u306e\u7406\u89e3",
                                    }),
                                    Object(o.jsx)("div", {
                                      className: "feature",
                                      children:
                                        "\u2713 \u57fa\u790e\u30b9\u30ad\u30eb\u7fd2\u5f97",
                                    }),
                                    Object(o.jsx)("div", {
                                      className: "feature",
                                      children:
                                        "\u2713 \u5b9f\u8df5\u6e96\u5099",
                                    }),
                                  ],
                                }),
                                Object(o.jsx)("a", {
                                  href: n.udemy_url,
                                  children: Object(o.jsx)("button", {
                                    className: "button pricing-btn",
                                    children:
                                      "Udemy\u3067\u53d7\u8b1b\u958b\u59cb\uff01",
                                  }),
                                }),
                              ],
                            }),
                            Object(o.jsxs)("div", {
                              className: "pricing-card practical",
                              children: [
                                Object(o.jsxs)("div", {
                                  className: "card-header",
                                  children: [
                                    Object(o.jsx)("h3", {
                                      children: "\u5b9f\u8df5\u7de8",
                                    }),
                                    Object(o.jsx)("div", {
                                      className: "lessons",
                                      children: "\u51685\u56de",
                                    }),
                                  ],
                                }),
                                Object(o.jsx)("div", {
                                  className: "price",
                                  children: Object(o.jsx)("span", {
                                    className: "amount",
                                    children: "24,800\u5186",
                                  }),
                                }),
                                Object(o.jsxs)("div", {
                                  className: "features",
                                  children: [
                                    Object(o.jsx)("div", {
                                      className: "feature",
                                      children:
                                        "\u2713 \u5b9f\u8df5\u7684\u306a\u624b\u6cd5",
                                    }),
                                    Object(o.jsx)("div", {
                                      className: "feature",
                                      children:
                                        "\u2713 \u4e8b\u4f8b\u7814\u7a76",
                                    }),
                                    Object(o.jsx)("div", {
                                      className: "feature",
                                      children:
                                        "\u2713 \u696d\u52d9\u3078\u306e\u5fdc\u7528",
                                    }),
                                  ],
                                }),
                                Object(o.jsx)("a", {
                                  href: n.udemy_url,
                                  children: Object(o.jsx)("button", {
                                    className: "button pricing-btn",
                                    children:
                                      "Udemy\u3067\u53d7\u8b1b\u958b\u59cb\uff01",
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        Object(o.jsx)("div", {
                          className: "note",
                          children:
                            "\u203b\u53d7\u8b1b\u6599\u306fUdemy\u3067\u306e\u304a\u652f\u6255\u3044\u3068\u306a\u308a\u307e\u3059",
                        }),
                      ],
                    }),
                  }),
                  Object(o.jsx)("section", {
                    id: "contact",
                    className: "cta-section",
                    children: Object(o.jsxs)("div", {
                      className: "cta-inner",
                      children: [
                        Object(o.jsx)("h2", {
                          className: "cta-title",
                          children: "お問い合わせ",
                        }),
                        Object(o.jsx)("p", {
                          className: "cta-sub",
                          children:
                            "ご不明点等ございましたら、お気軽にお問い合わせください。",
                        }),
                        Object(o.jsx)("a", {
                          href: "https://tomihiro.biz/e-contact/",
                          className: "button cta-btn",
                          children: "お問い合わせフォームはこちら！",
                        }),
                      ],
                    }),
                  }),
                  Object(o.jsxs)("footer", {
                    className: "footer-container",
                    children: [
                      Object(o.jsxs)("div", {
                        className: "content",
                        children: [
                          Object(o.jsx)("div", {
                            className: "title",
                            children: "SOCIAL MEDIA",
                          }),
                          Object(o.jsx)("div", {
                            className: "sub",
                            children:
                              "\u6700\u65b0\u60c5\u5831\u3092\u304a\u5c4a\u3051\u3057\u307e\u3059",
                          }),
                          Object(o.jsxs)("div", {
                            className: "icons",
                            children: [
                              Object(o.jsx)("a", {
                                href: "https://www.instagram.com/".concat(
                                  n.instagram_id,
                                  "/"
                                ),
                                target: "_blank",
                                rel: "noopener noreferrer",
                                style: { color: "white" },
                                children: Object(o.jsx)("i", {
                                  className: "fab fa-instagram",
                                }),
                              }),
                              Object(o.jsx)("a", {
                                href: "https://www.facebook.com/".concat(
                                  n.facebook_id,
                                  "/"
                                ),
                                target: "_blank",
                                rel: "noopener noreferrer",
                                style: { color: "white" },
                                children: Object(o.jsx)("i", {
                                  className: "fab fa-facebook-square",
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      Object(o.jsxs)("div", {
                        className: "copyright",
                        children: [
                          "\xa9 2025 \u533b\u7642DX\u5b9f\u8df5\u8b1b\u5ea7. ",
                          Object(o.jsx)("br", {}),
                          "All rights reserved.",
                        ],
                      }),
                    ],
                  }),
                ],
              })
        );
      };
      Boolean(
        "localhost" === window.location.hostname ||
          "[::1]" === window.location.hostname ||
          window.location.hostname.match(
            /^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/
          )
      );
      var x = () => {
        Object(t.useEffect)(() => {
          fetch("/media-data.json")
            .then((e) => {
              if (!e.ok) throw new Error("Network response was not ok");
              return e.json();
            })
            .then((e) => {
              if (e.GA4_TRACKING_ID && !window.gtag) {
                const s = document.createElement("script");
                (s.src = "https://www.googletagmanager.com/gtag/js?id=".concat(
                  e.GA4_TRACKING_ID
                )),
                  (s.async = !0),
                  document.head.appendChild(s);
                const c = document.createElement("script");
                (c.innerHTML =
                  "\n            window.dataLayer = window.dataLayer || [];\n            function gtag(){dataLayer.push(arguments);}\n            gtag('js', new Date());\n            gtag('config', '".concat(
                    e.GA4_TRACKING_ID,
                    "');\n          "
                  )),
                  document.head.appendChild(c);
              }
            })
            .catch((e) => {
              console.error(
                "\u30c7\u30fc\u30bf\u306e\u53d6\u5f97\u306b\u5931\u6557\u3057\u307e\u3057\u305f:",
                e
              );
            });
        }, []);
      };
      function v() {
        return (
          x(), Object(o.jsx)(a.a.StrictMode, { children: Object(o.jsx)(O, {}) })
        );
      }
      n.a.render(Object(o.jsx)(v, {}), document.getElementById("root")),
        "serviceWorker" in navigator &&
          navigator.serviceWorker.ready
            .then((e) => {
              e.unregister();
            })
            .catch((e) => {
              console.error(e.message);
            });
    },
  ],
  [[14, 1, 2]],
]);
//# sourceMappingURL=main.8e8023e2.chunk.js.map
