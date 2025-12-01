    // const canvas = document.getElementById('snow');
    // const ctx = canvas.getContext('2d');

    // const state = {
    //   W: innerWidth,
    //   H: innerHeight,
    //   density: 300,
    //   baseWind: 7.5,
    //   devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
    //   time: 0,
    // };

    // class Flake {
    //   constructor(){ this.reset(true); }

    //   reset(init = false){
    //     this.z = Math.random() * 1 + 0.2;
    //     this.r = Math.pow(this.z, 1.1) * (1.4 + Math.random() * 2.0);
    //     if (!isFinite(this.r) || isNaN(this.r) || this.r <= 0) this.r = 1;

    //     this.x = Math.random() * state.W;
    //     this.y = init ? Math.random() * state.H : -10 - Math.random() * 100;

    //     this.vy = 5 + Math.random() * 3;
    //     this.vxBase = 3.5 + Math.random() * 2;

    //     this.opacity = 0.5 + Math.random() * 0.25;
    //     this.angle = Math.random() * Math.PI * 2;
    //     this.angleSpeed = 0.02 + Math.random() * 0.03;
    //   }

    //   step(wind, time){
    //     const swirl = Math.sin(this.angle + time * 3) * 5;
    //     const verticalSway = Math.cos(this.angle + time * 2) * 2;

    //     const dx = (this.vxBase + wind + swirl);
    //     const dy = (this.vy + verticalSway);
    //     this.x += dx;
    //     this.y += dy;

    //     this.angle += this.angleSpeed;

    //     if (this.y > state.H + this.r * 2) this.reset(false);
    //     if (this.x > state.W + 50) this.x = -50;
    //     if (this.x < -100) this.x = state.W + 50;
    //   }

    //   draw(ctx){
    //     const cx = this.x, cy = this.y, cr = this.r;
    //     ctx.save();
    //     ctx.globalAlpha = this.opacity;

    //     const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr * 2);
    //     gradient.addColorStop(0, 'rgba(255,255,255,1)');
    //     gradient.addColorStop(0.3, 'rgba(230,240,255,0.9)');
    //     gradient.addColorStop(0.6, 'rgba(200,220,255,0.6)');
    //     gradient.addColorStop(1, 'rgba(255,255,255,0)');
    //     ctx.fillStyle = gradient;

    //     // Draw realistic circular snowflake with soft blur edges
    //     ctx.beginPath();
    //     ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    //     ctx.fill();

    //     // Add slight glow
    //     ctx.shadowColor = 'rgba(255, 255, 255, 0.18)';
    //     ctx.shadowBlur = 10;

    //     ctx.restore();
    //   }
    // }

    // let flakes = [];

    // function createFlakes(target) {
    //   const areaScale = (state.W * state.H) / (1366 * 768);
    //   const finalCount = Math.round(target * Math.max(0.6, areaScale));
    //   flakes = new Array(finalCount).fill(0).map(() => new Flake());
    // }

    // function init(){
    //   resize();
    //   createFlakes(state.density);
    //   loop();
    // }

    // function resize(){
    //   state.W = innerWidth; state.H = innerHeight;
    //   state.devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    //   canvas.width = Math.round(state.W * state.devicePixelRatio);
    //   canvas.height = Math.round(state.H * state.devicePixelRatio);
    //   canvas.style.width = state.W + 'px';
    //   canvas.style.height = state.H + 'px';
    //   ctx.setTransform(state.devicePixelRatio, 0, 0, state.devicePixelRatio, 0, 0);
    // }

    // let resizeT;
    // window.addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(() => { resize(); init(); }, 120); });

    // function loop(time){
    //   state.time = (time || 0) * 0.001;
    //   ctx.clearRect(0, 0, state.W, state.H);

    //   for (const f of flakes) {
    //     f.step(state.baseWind, state.time);
    //     f.draw(ctx);
    //   }

    //   requestAnimationFrame(loop);
    // }

    // init();

    const canvas = document.getElementById('snow');
    const ctx = canvas.getContext('2d');

    const state = {
      W: innerWidth,
      H: innerHeight,
      density: 300,
      baseWind: 6, // decreased slightly for slower speed
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      time: 0,
    };

    class Flake {
      constructor(){ this.reset(true); }

      reset(init = false){
        this.z = Math.random() *1 + 0.2;
        this.r = Math.pow(this.z, 1.1) * (1.4 + Math.random() * 2.5);
        if (!isFinite(this.r) || isNaN(this.r) || this.r <= 0) this.r = 1;

        this.x = Math.random() * state.W;
        this.y = init ? Math.random() * state.H : -10 - Math.random() * 100;

        this.vy = 3.5 + Math.random() * 2.5; // slightly reduced speed
        this.vxBase = 2.5 + Math.random() * 1.5; // slightly reduced horizontal drift

        this.opacity = 0.35 + Math.random() * 0.4; // reduced opacity for realism
        this.angle = Math.random() * Math.PI * 2;
        this.angleSpeed = 0.02 + Math.random() * 0.04;
      }

      step(wind, time){
        const swirl = Math.sin(this.angle + time * 3) * 5;
        const verticalSway = Math.cos(this.angle + time * 2) * 2;

        const dx = (this.vxBase + wind + swirl) * 0.7; // overall slower horizontal motion
        const dy = (this.vy + verticalSway) * 0.7; // overall slower vertical motion
        this.x += dx;
        this.y += dy;

        this.angle += this.angleSpeed;

        if (this.y > state.H + this.r * 2) this.reset(false);
        if (this.x > state.W + 50) this.x = -50;
        if (this.x < -100) this.x = state.W + 50;
      }

      draw(ctx){
        const cx = this.x, cy = this.y, cr = this.r;
        ctx.save();
        ctx.globalAlpha = this.opacity;

        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr * 2);
        gradient.addColorStop(0, 'rgba(255,255,255,0.95)');
        gradient.addColorStop(0.3, 'rgba(235,240,255,0.8)');
        gradient.addColorStop(0.6, 'rgba(210,220,255,0.4)');
        gradient.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gradient;

        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowColor = 'rgba(255,255,255,0.5)';
        ctx.shadowBlur = 3;

        ctx.restore();
      }
    }

    let flakes = [];

    function createFlakes(target) {
      const areaScale = (state.W * state.H) / (1366 * 768);
      const finalCount = Math.round(target * Math.max(0.6, areaScale));
      flakes = new Array(finalCount).fill(0).map(() => new Flake());
    }

    function init(){
      resize();
      createFlakes(state.density);
      loop();
    }

    function resize(){
      state.W = innerWidth; state.H = innerHeight;
      state.devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(state.W * state.devicePixelRatio);
      canvas.height = Math.round(state.H * state.devicePixelRatio);
      canvas.style.width = state.W + 'px';
      canvas.style.height = state.H + 'px';
      ctx.setTransform(state.devicePixelRatio, 0, 0, state.devicePixelRatio, 0, 0);
    }

    let resizeT;
    window.addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(() => { resize(); init(); }, 120); });

    function loop(time){
      state.time = (time || 0) * 0.001;
      ctx.clearRect(0, 0, state.W, state.H);

      for (const f of flakes) {
        f.step(state.baseWind, state.time);
        f.draw(ctx);
      }

      requestAnimationFrame(loop);
    }

    init();