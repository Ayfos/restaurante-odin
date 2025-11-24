/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/css/style.css":
/*!*****************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/css/style.css ***!
  \*****************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\n\n    --color-primary: #1a1a1a;\n    --color-secondary: #c9a96e;\n    --color-accent: #8b4513;\n    --color-light: #f8f8f8;\n    --color-text: #333333;\n    --color-text-light: #666666;\n\n    /* Tipografía */\n    --font-primary: 'Georgia', serif;\n    --font-secondary: 'Arial', sans-serif;\n\n    /* Espaciado*/\n    --spacing-xs: 0.5rem;\n    --spacing-sm: 1rem;\n    --spacing-md: 2rem;\n    --spacing-lg: 4rem;\n    --spacing-xl: 6rem;\n}\n\n* {\n    margin: 0;\n    padding: 0;\n    box-sizing: border-box;\n}\n\nbody {\n    font-family: var(--font-secondary);\n    line-height: 1.6;\n    color: var(--color-text);\n    background-color: var(--color-light);\n}\n\n/* HEADER Y NAVEGACIÓN */\nheader {\n    background-color: var(--color-primary);\n    padding: var(--spacing-sm) 0;\n    position: sticky;\n    top: 0;\n    z-index: 100;\n}\n\nnav {\n    display: flex;\n    justify-content: center;\n    gap: var(--spacing-md);\n    flex-wrap: wrap;\n}\n\n.nav-btn {\n    background: transparent;\n    border: 2px solid var(--color-secondary);\n    color: var(--color-secondary);\n    padding: var(--spacing-xs) var(--spacing-sm);\n    font-family: var(--font-primary);\n    font-size: 1.1rem;\n    cursor: pointer;\n    transition: all 0.3s ease;\n    border-radius: 4px;\n}\n\n.nav-btn:hover {\n    background-color: var(--color-secondary);\n    color: var(--color-primary);\n    transform: translateY(-2px);\n}\n\n/* HERO SECTION */\n.hero {\n    background-size: cover;\n    background-position: center;\n    background-repeat: no-repeat;\n    color: var(--color-light);\n    text-align: center;\n    padding: var(--spacing-xl) var(--spacing-md);\n    min-height: 80vh;\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    align-items: center;\n}\n\n.hero h1 {\n    font-family: var(--font-primary);\n    font-size: 4rem;\n    margin-bottom: var(--spacing-sm);\n    color: var(--color-secondary);\n    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);\n}\n\n.slogan {\n    font-size: 1.8rem;\n    margin-bottom: var(--spacing-md);\n    font-style: italic;\n    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);\n    max-width: 600px;\n}\n\n.cta-button {\n    background-color: var(--color-secondary);\n    color: var(--color-primary);\n    border: none;\n    padding: var(--spacing-sm) var(--spacing-md);\n    font-size: 1.2rem;\n    font-family: var(--font-primary);\n    cursor: pointer;\n    border-radius: 4px;\n    transition: transform 0.3s ease;\n}\n\n.cta-button:hover {\n    transform: scale(1.05);\n}\n\n/* SECCIONES GENERALES */\nsection {\n    padding: var(--spacing-lg) var(--spacing-md);\n    max-width: 1200px;\n    margin: 0 auto;\n}\n\n/* DESCRIPCIÓN */\n.description {\n    text-align: center;\n    padding: var(--spacing-xl) var(--spacing-md);\n}\n\n.description h2 {\n    font-family: var(--font-primary);\n    font-size: 2.5rem;\n    color: var(--color-primary);\n    margin-bottom: var(--spacing-md);\n}\n\n.description p {\n    font-size: 1.2rem;\n    line-height: 1.8;\n    color: var(--color-text);\n    max-width: 800px;\n    margin: 0 auto;\n}\n\n/* ESPECIALIDADES */\n.specialties {\n    text-align: center;\n    background-color: white;\n    padding: var(--spacing-xl) var(--spacing-md);\n}\n\n.specialties h2 {\n    font-family: var(--font-primary);\n    font-size: 2.5rem;\n    color: var(--color-primary);\n    margin-bottom: var(--spacing-lg);\n}\n\n.specialties-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n    gap: var(--spacing-md);\n    max-width: 1000px;\n    margin: 0 auto;\n}\n\n.specialty-item {\n    background: var(--color-light);\n    padding: var(--spacing-md);\n    border-radius: 8px;\n    border: 1px solid #e0e0e0;\n    transition: transform 0.3s ease;\n}\n\n.specialty-item:hover {\n    transform: translateY(-5px);\n}\n\n.specialty-item h3 {\n    color: var(--color-accent);\n    margin-bottom: var(--spacing-xs);\n    font-family: var(--font-primary);\n}\n\n.specialty-item p {\n    color: var(--color-text-light);\n    line-height: 1.6;\n}\n\n/* HORARIOS */\n.hours {\n    text-align: center;\n    padding: var(--spacing-lg) var(--spacing-md);\n    background-color: var(--color-primary);\n    color: var(--color-light);\n}\n\n.hours h2 {\n    font-family: var(--font-primary);\n    font-size: 2.5rem;\n    color: var(--color-secondary);\n    margin-bottom: var(--spacing-md);\n}\n\n.hours-list {\n    max-width: 500px;\n    margin: 0 auto;\n}\n\n.hour-item {\n    display: flex;\n    justify-content: space-between;\n    padding: var(--spacing-sm) 0;\n    border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n\n.hour-item:last-child {\n    border-bottom: none;\n}\n\n.days {\n    font-weight: bold;\n}\n\n.time {\n    color: var(--color-secondary);\n}\n\n/* INFORMACIÓN DE CONTACTO */\n.contact-info {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n    gap: var(--spacing-md);\n    max-width: 1000px;\n    margin: 0 auto var(--spacing-xl);\n    text-align: center;\n}\n\n.contact-item {\n    background: white;\n    padding: var(--spacing-md);\n    border-radius: 8px;\n    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);\n}\n\n.contact-item h3 {\n    color: var(--color-accent);\n    margin-bottom: var(--spacing-xs);\n    font-family: var(--font-primary);\n}\n\n.contact-item p {\n    color: var(--color-text-light);\n    line-height: 1.6;\n}\n\n/* FORMULARIO DE RESERVAS */\n.contact-form {\n    background: white;\n    padding: var(--spacing-xl);\n    border-radius: 12px;\n    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n    max-width: 800px;\n    margin: 0 auto;\n}\n\n.contact-form h2 {\n    font-family: var(--font-primary);\n    color: var(--color-primary);\n    text-align: center;\n    margin-bottom: var(--spacing-lg);\n    font-size: 2.2rem;\n}\n\n.form-row {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: var(--spacing-md);\n}\n\n.form-group {\n    margin-bottom: var(--spacing-md);\n}\n\n.form-group input,\n.form-group textarea {\n    width: 100%;\n    padding: var(--spacing-sm);\n    border: 2px solid #e0e0e0;\n    border-radius: 8px;\n    font-size: 1rem;\n    font-family: var(--font-secondary);\n    transition: all 0.3s ease;\n    background-color: var(--color-light);\n}\n\n.form-group input:focus,\n.form-group textarea:focus {\n    outline: none;\n    border-color: var(--color-secondary);\n    background-color: white;\n    box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.1);\n}\n\n.form-group textarea {\n    resize: vertical;\n    min-height: 100px;\n}\n\n.contact-form button {\n    width: 100%;\n    background: var(--color-secondary);\n    color: var(--color-primary);\n    border: none;\n    padding: var(--spacing-sm);\n    font-size: 1.2rem;\n    font-family: var(--font-primary);\n    border-radius: 8px;\n    cursor: pointer;\n    transition: all 0.3s ease;\n    font-weight: bold;\n    margin-top: var(--spacing-sm);\n}\n\n.contact-form button:hover {\n    background: #b89454;\n    transform: translateY(-2px);\n    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);\n}\n\n/* ===== DISEÑO RESPONSIVE ===== */\n\n/* TABLETS (768px - 1024px) */\n@media (max-width: 1024px) {\n    .hero h1 {\n        font-size: 3rem;\n    }\n\n    .slogan {\n        font-size: 1.5rem;\n    }\n\n    .specialties-grid {\n        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n        gap: var(--spacing-sm);\n    }\n\n    section {\n        padding: var(--spacing-md) var(--spacing-sm);\n    }\n\n    .contact-info {\n        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n    }\n}\n\n/* MÓVILES (320px - 768px) */\n@media (max-width: 768px) {\n\n    /* Header y Navegación */\n    nav {\n        flex-direction: column;\n        gap: var(--spacing-xs);\n        align-items: center;\n    }\n\n    .nav-btn {\n        width: 200px;\n        text-align: center;\n    }\n\n    /* Hero Section */\n    .hero {\n        padding: var(--spacing-lg) var(--spacing-sm);\n        min-height: 60vh;\n    }\n\n    .hero h1 {\n        font-size: 2.5rem;\n    }\n\n    .slogan {\n        font-size: 1.2rem;\n    }\n\n    .cta-button {\n        padding: var(--spacing-xs) var(--spacing-sm);\n        font-size: 1rem;\n    }\n\n    /* Tipografía */\n    .description h2,\n    .specialties h2,\n    .hours h2,\n    .contact-form h2 {\n        font-size: 2rem;\n    }\n\n    .description p {\n        font-size: 1rem;\n    }\n\n    /* Grid y Layout */\n    .specialties-grid {\n        grid-template-columns: 1fr;\n        gap: var(--spacing-sm);\n    }\n\n    .form-row {\n        grid-template-columns: 1fr !important;\n    }\n\n    .contact-info {\n        grid-template-columns: 1fr;\n    }\n\n    /* Contact Info */\n    .contact-item {\n        text-align: center;\n        margin-bottom: var(--spacing-md);\n    }\n\n    /* Horarios */\n    .hour-item {\n        flex-direction: column;\n        text-align: center;\n        gap: var(--spacing-xs);\n    }\n\n    /* Formulario */\n    .contact-form {\n        padding: var(--spacing-md);\n    }\n}\n\n/* MÓVILES PEQUEÑOS (320px - 480px) */\n@media (max-width: 480px) {\n    .hero h1 {\n        font-size: 2rem;\n    }\n\n    .slogan {\n        font-size: 1rem;\n    }\n\n    .description h2,\n    .specialties h2,\n    .hours h2 {\n        font-size: 1.8rem;\n    }\n\n    .contact-form {\n        padding: var(--spacing-md);\n    }\n\n    .contact-form h2 {\n        font-size: 1.8rem;\n    }\n}\n\n/* ESCRITORIOS GRANDES (1440px+) */\n@media (min-width: 1440px) {\n    .hero h1 {\n        font-size: 5rem;\n    }\n\n    .slogan {\n        font-size: 2.2rem;\n    }\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurante-odin/./src/css/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurante-odin/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurante-odin/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurante-odin/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurante-odin/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurante-odin/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurante-odin/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurante-odin/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurante-odin/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }),

/***/ "./src/about-page.js":
/*!***************************!*\
  !*** ./src/about-page.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction createAboutPage() {\n    const content = document.createElement('div');\n    content.classList.add('about-content');\n    \n    const title = document.createElement('h1');\n    title.textContent = 'Sobre Aura Grill';\n    content.appendChild(title);\n\n    // HISTORIA\n    const historySection = document.createElement('section');\n    historySection.classList.add('history');\n    \n    const historyTitle = document.createElement('h2');\n    historyTitle.textContent = 'Nuestra Historia';\n    \n    const historyText = document.createElement('p');\n    historyText.textContent = 'Aura Grill nació en 2018 de la visión de la chef Brenda Chalde, quien soñaba con crear un espacio donde la gastronomía trascendiera lo convencional. Combinando técnicas ancestrales con innovación culinaria, hemos creado un concepto único que celebra los sabores puros y las experiencias sensoriales.';\n    \n    historySection.appendChild(historyTitle);\n    historySection.appendChild(historyText);\n\n    // FILOSOFÍA\n    const philosophySection = document.createElement('section');\n    philosophySection.classList.add('philosophy');\n    \n    const philosophyTitle = document.createElement('h2');\n    philosophyTitle.textContent = 'Nuestra Filosofía';\n    \n    const philosophyText = document.createElement('p');\n    philosophyText.textContent = 'Creemos que cada plato debe contar una historia y despertar emociones. Trabajamos exclusivamente con productores locales y ingredientes de temporada, respetando los procesos naturales y potenciando el sabor auténtico de cada elemento.';\n    \n    philosophySection.appendChild(philosophyTitle);\n    philosophySection.appendChild(philosophyText);\n\n    // EQUIPO\n    const teamSection = document.createElement('section');\n    teamSection.classList.add('team');\n    \n    const teamTitle = document.createElement('h2');\n    teamTitle.textContent = 'Nuestro Equipo';\n    \n    const teamGrid = document.createElement('div');\n    teamGrid.classList.add('team-grid');\n    \n    teamGrid.innerHTML = `\n        <div class=\"team-member\">\n            <h3>Brenda Chalde</h3>\n            <p class=\"position\">Chef Ejecutivo</p>\n            <p>Formado en el Celler de Can Roca, con 15 años de experiencia en gastronomía de vanguardia.</p>\n        </div>\n        <div class=\"team-member\">\n            <h3>Sofía Porcél</h3>\n            <p class=\"position\">Sumiller</p>\n            <p>Especialista en maridajes, con certificación internacional y pasión por los vinos de autor.</p>\n        </div>\n        <div class=\"team-member\">\n            <h3>Gina Jiménez</h3>\n            <p class=\"position\">Director de Sala</p>\n            <p>20 años creando experiencias memorables para nuestros comensales.</p>\n        </div>\n    `;\n    \n    teamSection.appendChild(teamTitle);\n    teamSection.appendChild(teamGrid);\n\n\n    content.appendChild(historySection);\n    content.appendChild(philosophySection);\n    content.appendChild(teamSection);\n\n    return content;\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createAboutPage);\n\n//# sourceURL=webpack://restaurante-odin/./src/about-page.js?\n}");

/***/ }),

/***/ "./src/contact-page.js":
/*!*****************************!*\
  !*** ./src/contact-page.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction createContactPage() {\n    const content = document.createElement('div');\n    content.classList.add('contact-content');\n\n    const title = document.createElement('h1');\n    title.textContent = 'Contacto';\n    content.appendChild(title);\n\n    // INFORMACIÓN DE CONTACTO\n    const contactInfo = document.createElement('section');\n    contactInfo.classList.add('contact-info');\n\n    contactInfo.innerHTML = `\n        <div class=\"contact-item\">\n            <h3>📍 Dirección</h3>\n            <p>Paseo de la Castellana, 89<br>28046 Madrid</p>\n        </div>\n        <div class=\"contact-item\">\n            <h3>📞 Teléfonos</h3>\n            <p>Reservas: +34 91 123 45 67<br>Administración: +34 91 123 45 68</p>\n        </div>\n        <div class=\"contact-item\">\n            <h3>✉️ Email</h3>\n            <p>reservas@auragrill.com<br>info@auragrill.com</p>\n        </div>\n        <div class=\"contact-item\">\n            <h3>🕒 Horarios</h3>\n            <p>Lunes a Domingo<br>13:00 - 23:00 hrs</p>\n        </div>\n    `;\n\n    // FORMULARIO DE CONTACTO\n    const contactForm = document.createElement('section');\n    contactForm.classList.add('contact-form');\n\n    const formTitle = document.createElement('h2');\n    formTitle.textContent = 'Reserva tu Mesa';\n\n    const form = document.createElement('form');\n    form.innerHTML = `\n<div class=\"form-row\">\n    <div class=\"form-group\">\n    <input type=\"text\" placeholder=\"Nombre completo\" required>\n    </div>\n    <div class=\"form-group\">\n    <input type=\"email\" placeholder=\"Email\" required>\n    </div>\n</div>\n<div class=\"form-row\">\n    <div class=\"form-group\">\n    <input type=\"tel\" placeholder=\"Teléfono\">\n    </div>\n    <div class=\"form-group\">\n    <input type=\"date\" placeholder=\"Fecha\" required>\n    </div>\n</div>\n<div class=\"form-row\">\n    <div class=\"form-group\">\n    <input type=\"time\" placeholder=\"Hora\" required>\n    </div>\n    <div class=\"form-group\">\n    <input type=\"number\" placeholder=\"Número de personas\" min=\"1\" max=\"20\">\n    </div>\n</div>\n<div class=\"form-group\">\n    <textarea placeholder=\"Mensaje adicional (alergias, celebración especial, etc.)\" rows=\"4\"></textarea>\n</div>\n<button type=\"submit\">Reservar Mesa</button>\n`;\n    contactForm.appendChild(formTitle);\n    contactForm.appendChild(form);\n\n    content.appendChild(contactInfo);\n    content.appendChild(contactForm);\n\n    return content;\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createContactPage);\n\n//# sourceURL=webpack://restaurante-odin/./src/contact-page.js?\n}");

/***/ }),

/***/ "./src/css/style.css":
/*!***************************!*\
  !*** ./src/css/style.css ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/css/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurante-odin/./src/css/style.css?\n}");

/***/ }),

/***/ "./src/home-page.js":
/*!**************************!*\
  !*** ./src/home-page.js ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _images_restaurant_hero_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/restaurant-hero.jpg */ \"./src/images/restaurant-hero.jpg\");\n\n\n\nfunction createHomePage() {\n    const content = document.createElement('div');\n    content.classList.add('home-content');\n\n    // HERO SECTION\n    const heroSection = document.createElement('section');\n    heroSection.classList.add('hero');\n    heroSection.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${_images_restaurant_hero_jpg__WEBPACK_IMPORTED_MODULE_0__[\"default\"]})`;\n\n    const restaurantName = document.createElement('h1');\n    restaurantName.textContent = 'Aura Grill';\n\n    const slogan = document.createElement('p');\n    slogan.textContent = 'Donde cada bocado crea su propia aura';\n    slogan.classList.add('slogan');\n\n    const ctaButton = document.createElement('button');\n    ctaButton.textContent = 'Descubrir Menú';\n    ctaButton.classList.add('cta-button');\n\n    ctaButton.addEventListener('click', () => {\n        document.getElementById('menu-btn').click();\n    });\n\n    heroSection.appendChild(restaurantName);\n    heroSection.appendChild(slogan);\n    heroSection.appendChild(ctaButton);\n\n    // SECCIÓN DESCRIPCIÓN\n    const descriptionSection = document.createElement('section');\n    descriptionSection.classList.add('description');\n\n    const descTitle = document.createElement('h2');\n    descTitle.textContent = 'Una Experiencia Sensorial Única';\n\n    const descText = document.createElement('p');\n    descText.textContent = 'En Aura Grill, fusionamos técnicas culinarias vanguardistas con ingredientes de la más alta calidad. Cada plato es una obra maestra diseñada para despertar tus sentidos y crear momentos inolvidables alrededor de la mesa.';\n\n    descriptionSection.appendChild(descTitle);\n    descriptionSection.appendChild(descText);\n\n    // SECCIÓN ESPECIALIDADES\n    const specialtiesSection = document.createElement('section');\n    specialtiesSection.classList.add('specialties');\n\n    const specialtiesTitle = document.createElement('h2');\n    specialtiesTitle.textContent = 'Nuestras Especialidades';\n\n    const specialtiesGrid = document.createElement('div');\n    specialtiesGrid.classList.add('specialties-grid');\n\n    // Especialidad 1\n    const specialty1 = document.createElement('div');\n    specialty1.classList.add('specialty-item');\n    specialty1.innerHTML = `\n        <h3>Corte Aura</h3>\n        <p>Corte premium madurado 28 días con sales ahumadas</p>\n    `;\n    \n    // Especialidad 2\n    const specialty2 = document.createElement('div');\n    specialty2.classList.add('specialty-item');\n    specialty2.innerHTML = `\n        <h3>Risotto de Azafrán</h3>\n        <p>Arborio cremoso con azafrán de La Mancha y parmesano</p>\n    `;\n    \n    // Especialidad 3\n    const specialty3 = document.createElement('div');\n    specialty3.classList.add('specialty-item');\n    specialty3.innerHTML = `\n        <h3>Bacalao Negro</h3>\n        <p>Bacalao confitado con piel crujiente y emulsión cítrica</p>\n    `;\n\n    specialtiesGrid.appendChild(specialty1);\n    specialtiesGrid.appendChild(specialty2);\n    specialtiesGrid.appendChild(specialty3);\n\n    specialtiesSection.appendChild(specialtiesTitle);\n    specialtiesSection.appendChild(specialtiesGrid);\n\n    // SECCIÓN HORARIOS\n    const hoursSection = document.createElement('section');\n    hoursSection.classList.add('hours');\n\n    const hoursTitle = document.createElement('h2');\n    hoursTitle.textContent = 'Horarios';\n\n    const hoursList = document.createElement('div');\n    hoursList.classList.add('hours-list');\n    hoursList.innerHTML = `\n        <div class=\"hour-item\">\n            <span class=\"days\">Lunes - Jueves</span>\n            <span class=\"time\">13:00 - 23:00</span>\n        </div>\n        <div class=\"hour-item\">\n            <span class=\"days\">Viernes - Sábado</span>\n            <span class=\"time\">13:00 - 00:00</span>\n        </div>\n        <div class=\"hour-item\">\n            <span class=\"days\">Domingo</span>\n            <span class=\"time\">13:00 - 22:00</span>\n        </div>\n    `;\n\n    hoursSection.appendChild(hoursTitle);\n    hoursSection.appendChild(hoursList);\n\n    // AÑADIR TODAS LAS SECCIONES AL CONTENIDO\n    content.appendChild(heroSection);\n    content.appendChild(descriptionSection);\n    content.appendChild(specialtiesSection);\n    content.appendChild(hoursSection);\n\n    return content;\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createHomePage);\n\n//# sourceURL=webpack://restaurante-odin/./src/home-page.js?\n}");

/***/ }),

/***/ "./src/images/restaurant-hero.jpg":
/*!****************************************!*\
  !*** ./src/images/restaurant-hero.jpg ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + \"images/restaurant-hero.jpg\");\n\n//# sourceURL=webpack://restaurante-odin/./src/images/restaurant-hero.jpg?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _css_style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./css/style.css */ \"./src/css/style.css\");\n/* harmony import */ var _home_page_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home-page.js */ \"./src/home-page.js\");\n/* harmony import */ var _menu_page_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu-page.js */ \"./src/menu-page.js\");\n/* harmony import */ var _contact_page_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./contact-page.js */ \"./src/contact-page.js\");\n/* harmony import */ var _about_page_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./about-page.js */ \"./src/about-page.js\");\n\n\n\n\n\n\n\nconst contentDiv = document.getElementById('content');\n\n// Función para limpiar y cargar contenido\nfunction loadPage(pageCreator) {\n    contentDiv.innerHTML = ''; // Limpiar contenido\n    contentDiv.appendChild(pageCreator()); // Cargar nueva página\n}\n\n// Cargar página de inicio al inicio\nloadPage(_home_page_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"]);\n\n// Event listeners para los botones\ndocument.getElementById('home-btn').addEventListener('click', () => {\n    loadPage(_home_page_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"]);\n});\n\ndocument.getElementById('menu-btn').addEventListener('click', () => {\n    loadPage(_menu_page_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"]);\n});\n\ndocument.getElementById('contact-btn').addEventListener('click', () => {\n    loadPage(_contact_page_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"]);\n});\n\ndocument.getElementById('about-btn').addEventListener('click', () => {\n    loadPage(_about_page_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"]);\n})\n\n//# sourceURL=webpack://restaurante-odin/./src/index.js?\n}");

/***/ }),

/***/ "./src/menu-page.js":
/*!**************************!*\
  !*** ./src/menu-page.js ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction createMenuPage() {\n    const content = document.createElement('div');\n    content.classList.add('menu-content');\n    \n    const title = document.createElement('h1');\n    title.textContent = 'Nuestro Menú';\n    content.appendChild(title);\n\n    // SECCIÓN ENTRADAS\n    const appetizersSection = document.createElement('section');\n    appetizersSection.classList.add('menu-section');\n    \n    const appetizersTitle = document.createElement('h2');\n    appetizersTitle.textContent = 'Entradas';\n    appetizersSection.appendChild(appetizersTitle);\n\n    const appetizer1 = createMenuItem(\n        'Tartar de Atún Rojo',\n        'Atún rojo de almadraba, aguacate, wasabi y salsa ponzu',\n        '24'\n    );\n\n    const appetizer2 = createMenuItem(\n        'Foie Gras de la Casa',\n        'Terrina de foie gras con reducción de Oporto y pan brioche',\n        '28'\n    );\n\n    const appetizer3 = createMenuItem(\n        'Carpaccio de Setas',\n        'Setas silvestres con parmesano, rúcula y trufa negra',\n        '19'\n    );\n\n    appetizersSection.appendChild(appetizer1);\n    appetizersSection.appendChild(appetizer2);\n    appetizersSection.appendChild(appetizer3);\n\n    // SECCIÓN PLATOS PRINCIPALES\n    const mainsSection = document.createElement('section');\n    mainsSection.classList.add('menu-section');\n    \n    const mainsTitle = document.createElement('h2');\n    mainsTitle.textContent = 'Platos Principales';\n    mainsSection.appendChild(mainsTitle);\n\n    const main1 = createMenuItem(\n        'Corte Aura',\n        'Corte premium madurado 28 días con sales ahumadas y verduras asadas',\n        '42'\n    );\n\n    const main2 = createMenuItem(\n        'Bacalao Negro',\n        'Bacalao confitado con piel crujiente y emulsión cítrica',\n        '36'\n    );\n\n    const main3 = createMenuItem(\n        'Risotto de Azafrán',\n        'Arborio cremoso con azafrán de La Mancha y parmesano 24 meses',\n        '26'\n    );\n\n    mainsSection.appendChild(main1);\n    mainsSection.appendChild(main2);\n    mainsSection.appendChild(main3);\n\n    // SECCIÓN POSTRES\n    const dessertsSection = document.createElement('section');\n    dessertsSection.classList.add('menu-section');\n    \n    const dessertsTitle = document.createElement('h2');\n    dessertsTitle.textContent = 'Postres';\n    dessertsSection.appendChild(dessertsTitle);\n\n    const dessert1 = createMenuItem(\n        'Texturas de Chocolate',\n        'Mousse, crujiente y helado de chocolate 70% Venezuela',\n        '14'\n    );\n\n    const dessert2 = createMenuItem(\n        'Torrija Líquida',\n        'Torrija de brioche con helado de vainilla de Madagascar',\n        '12'\n    );\n\n    dessertsSection.appendChild(dessert1);\n    dessertsSection.appendChild(dessert2);\n\n    // AÑADIR TODAS LAS SECCIONES\n    content.appendChild(appetizersSection);\n    content.appendChild(mainsSection);\n    content.appendChild(dessertsSection);\n\n    return content;\n}\n\n// FUNCIÓN AUXILIAR PARA CREAR ITEMS DEL MENÚ\nfunction createMenuItem(name, description, price) {\n    const menuItem = document.createElement('div');\n    menuItem.classList.add('menu-item');\n    \n    menuItem.innerHTML = `\n        <div class=\"item-header\">\n            <h3 class=\"item-name\">${name}</h3>\n            <span class=\"item-price\">${price}€</span>\n        </div>\n        <p class=\"item-description\">${description}</p>\n    `;\n    \n    return menuItem;\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createMenuPage);\n\n//# sourceURL=webpack://restaurante-odin/./src/menu-page.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;