/*
 * Photo crop tool for the site editor.
 *
 * Shows the selected photo inside the exact frame the website uses. Drag the
 * photo to position it, use the slider to zoom, and pick the frame shape.
 * Saves a short setting like "landscape 50 40 1.15" (shape, left-right %,
 * up-down %, zoom), which the website reads to draw the photo the same way.
 *
 * Field options (in config.yml):
 *   image_field:  name of the photo field this crop belongs to
 *   section_type: (home page only) which kind of section holds that photo
 *   default:      starting setting, e.g. "portrait 50 50 1"
 */
(function () {
  var SHAPES = [
    ["portrait", "Portrait", "4 / 5", 4 / 5],
    ["square", "Square", "1 / 1", 1],
    ["landscape", "Landscape", "3 / 2", 3 / 2],
    ["wide", "Wide", "16 / 9", 16 / 9]
  ];
  var NAVY = "#12284A", ORANGE = "#F6820D";

  function num(v, d) { var n = parseFloat(v); return isNaN(n) ? d : n; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function parse(v, def) {
    var p = String(v || def || "portrait 50 50 1").trim().split(/\s+/);
    var shape = SHAPES.some(function (s) { return s[0] === p[0]; }) ? p[0] : "portrait";
    return { shape: shape, x: clamp(num(p[1], 50), 0, 100), y: clamp(num(p[2], 50), 0, 100), zoom: clamp(num(p[3], 1), 1, 3) };
  }
  function format(c) {
    return [c.shape, Math.round(c.x), Math.round(c.y), (Math.round(c.zoom * 100) / 100).toString()].join(" ");
  }
  function shapeInfo(name) { return SHAPES.filter(function (s) { return s[0] === name; })[0] || SHAPES[0]; }
  function toJS(v) { return v && v.toJS ? v.toJS() : v; }

  // Find the photo this crop belongs to, at the top of the entry or inside a home page section.
  function findImage(data, imageField, sectionType, currentValue, cropName) {
    if (!data || !imageField) return null;
    if (!sectionType) return data[imageField] || null;
    var matches = (data.sections || []).filter(function (s) { return s && s.type === sectionType; });
    if (!matches.length) return null;
    var exact = matches.filter(function (s) { return currentValue && s[cropName] === currentValue; })[0];
    return (exact || matches[0])[imageField] || null;
  }

  var Control = createClass({
    getInitialState: function () { return { nat: null, dragging: false }; },

    crop: function () { return parse(this.props.value, this.props.field.get("default")); },
    save: function (c) { this.props.onChange(format(c)); },

    imageSrc: function () {
      var f = this.props.field;
      var data = toJS(this.props.entry.get("data")) || {};
      return findImage(data, f.get("image_field"), f.get("section_type"), this.props.value, f.get("name"));
    },
    imageUrl: function (src) {
      if (!src) return null;
      try {
        var a = this.props.getAsset && this.props.getAsset(src, this.props.field);
        var u = a && (a.url || String(a));
        if (u && u !== "[object Object]" && u !== "[object Promise]") return u;
      } catch (e) { /* fall back to the plain path */ }
      return src;
    },

    // Dragging: move the photo under the frame.
    startDrag: function (e) {
      if (!this.frame) return;
      e.preventDefault();
      var self = this, start = { px: e.clientX, py: e.clientY, c: this.crop() };
      var rect = this.frame.getBoundingClientRect();
      var nat = this.state.nat || { w: rect.width, h: rect.height };
      var cover = Math.max(rect.width / nat.w, rect.height / nat.h);
      var spanX = nat.w * cover - rect.width + rect.width * (start.c.zoom - 1);
      var spanY = nat.h * cover - rect.height + rect.height * (start.c.zoom - 1);
      function move(ev) {
        var c = { shape: start.c.shape, zoom: start.c.zoom, x: start.c.x, y: start.c.y };
        if (spanX > 0.5) c.x = clamp(start.c.x - (ev.clientX - start.px) / spanX * 100, 0, 100);
        if (spanY > 0.5) c.y = clamp(start.c.y - (ev.clientY - start.py) / spanY * 100, 0, 100);
        self.save(c);
      }
      function up() {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        self.setState({ dragging: false });
      }
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      this.setState({ dragging: true });
    },
    nudge: function (dx, dy) {
      var c = this.crop();
      c.x = clamp(c.x + dx, 0, 100); c.y = clamp(c.y + dy, 0, 100);
      this.save(c);
    },
    onKey: function (e) {
      var step = e.shiftKey ? 10 : 2;
      var map = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
      if (map[e.key]) { e.preventDefault(); this.nudge(map[e.key][0], map[e.key][1]); }
    },

    render: function () {
      var self = this;
      var src = this.imageSrc();
      var wrapStyle = { padding: "16px", display: "flex", flexDirection: "column", gap: "14px" };
      if (!src) {
        return h("div", { className: this.props.classNameWrapper, style: wrapStyle },
          h("p", { style: { margin: 0, color: "#5B6576" } }, "Choose a photo first. Then you can position and crop it here."));
      }
      var c = this.crop(), info = shapeInfo(c.shape), url = this.imageUrl(src);

      var shapeButtons = SHAPES.map(function (s) {
        var on = s[0] === c.shape;
        return h("button", {
          key: s[0], type: "button",
          onClick: function () { self.save({ shape: s[0], x: c.x, y: c.y, zoom: c.zoom }); },
          "aria-pressed": on ? "true" : "false",
          style: { padding: "8px 12px", border: "2px solid " + NAVY, background: on ? NAVY : "#fff", color: on ? "#fff" : NAVY, fontWeight: 700, cursor: "pointer", borderRadius: "4px" }
        }, s[1]);
      });

      var frame = h("div", {
        ref: function (el) { self.frame = el; },
        tabIndex: 0,
        role: "img",
        "aria-label": "Photo position preview. Drag to move, or use the arrow keys.",
        onPointerDown: this.startDrag,
        onKeyDown: this.onKey,
        style: { position: "relative", width: "100%", maxWidth: "460px", aspectRatio: info[2], overflow: "hidden", background: "#EEF1F5", cursor: this.state.dragging ? "grabbing" : "grab", touchAction: "none", boxShadow: "0 10px 0 " + ORANGE, marginBottom: "10px", outlineOffset: "3px" }
      }, h("img", {
        src: url, alt: "", draggable: false,
        onLoad: function (e) { var t = e.target; if (t.naturalWidth) self.setState({ nat: { w: t.naturalWidth, h: t.naturalHeight } }); },
        style: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: c.x + "% " + c.y + "%", transform: "scale(" + c.zoom + ")", transformOrigin: c.x + "% " + c.y + "%", pointerEvents: "none", userSelect: "none" }
      }));

      var zoomId = this.props.forID + "-zoom";
      var zoom = h("div", { style: { display: "flex", alignItems: "center", gap: "12px", maxWidth: "460px" } },
        h("label", { htmlFor: zoomId, style: { fontWeight: 700, minWidth: "44px" } }, "Zoom"),
        h("input", {
          id: zoomId, type: "range", min: 1, max: 3, step: 0.05, value: c.zoom,
          onChange: function (e) { self.save({ shape: c.shape, x: c.x, y: c.y, zoom: parseFloat(e.target.value) }); },
          style: { flex: 1, accentColor: ORANGE }
        }),
        h("span", { style: { minWidth: "44px", textAlign: "right", fontVariantNumeric: "tabular-nums" } }, Math.round(c.zoom * 100) + "%"));

      var reset = h("button", {
        type: "button",
        onClick: function () { self.save({ shape: c.shape, x: 50, y: 50, zoom: 1 }); },
        style: { alignSelf: "flex-start", padding: "6px 10px", border: "1px solid #9AA6B8", background: "#fff", cursor: "pointer", borderRadius: "4px" }
      }, "Re-center");

      return h("div", { className: this.props.classNameWrapper, style: wrapStyle },
        h("div", { style: { fontWeight: 700 } }, "Frame shape"),
        h("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px" } }, shapeButtons),
        h("div", { style: { fontWeight: 700 } }, "Drag the photo to position it (this is exactly how it will appear on the page)"),
        frame, zoom, reset);
    }
  });

  var Preview = createClass({ render: function () { return h("span", null, ""); } });

  CMS.registerWidget("photo_crop", Control, Preview);
})();
