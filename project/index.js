// Menangani loading scene
AFRAME.registerComponent("scene-loader", {
  init: function () {
    const loader = document.getElementById("loading");
    this.el.addEventListener("loaded", () => {
      if (loader) loader.style.display = "none";
      console.log("✅ Scene siap digunakan!");
    });
  },
});

// Simulasi kontrol tangan (pakai mouse/keyboard)
AFRAME.registerComponent("hand-controls-sim", {
  schema: {
    hand: { type: "string", default: "left" },
  },
  init: function () {
    this.hand = this.data.hand;
    this.position = this.el.object3D.position;
    this.rotation = this.el.object3D.rotation;
    this.speed = 0.02;
    this.rotateSpeed = 0.02;
    this.keys = {};

    window.addEventListener("keydown", (e) => (this.keys[e.key.toLowerCase()] = true));
    window.addEventListener("keyup", (e) => (this.keys[e.key.toLowerCase()] = false));
  },
  tick: function () {
    const p = this.position;
    const r = this.rotation;

    // Gerakan translasi
    if (this.keys["w"]) p.z -= this.speed;
    if (this.keys["s"]) p.z += this.speed;
    if (this.keys["a"]) p.x -= this.speed;
    if (this.keys["d"]) p.x += this.speed;
    if (this.keys["q"]) p.y += this.speed;
    if (this.keys["e"]) p.y -= this.speed;

    // Rotasi dengan panah
    if (this.keys["arrowleft"]) r.y += this.rotateSpeed;
    if (this.keys["arrowright"]) r.y -= this.rotateSpeed;
    if (this.keys["arrowup"]) r.x += this.rotateSpeed;
    if (this.keys["arrowdown"]) r.x -= this.rotateSpeed;
  },
});
