/* Вход в панораму: вид сверху «планетой», затем камера влетает в комнату. intro(src) → {go(view, done), stop()} */
window.panoIntro=(function(){
  var c,g,P,U={},raf=0,st=null;
  var FS='precision highp float;varying vec2 q;uniform sampler2D t;uniform vec2 k;uniform float d,yaw,pit;const float PI=3.14159265;void main(){vec2 s=q*k;float r2=dot(s,s),c=(-d*r2+sqrt(max(0.,1.+r2*(1.-d*d))))/(1.+r2);vec3 v=vec3(s*(d+c),c);float a=cos(pit),b=sin(pit);float y=v.y*a+v.z*b,z=v.z*a-v.y*b;gl_FragColor=texture2D(t,vec2(fract((atan(v.x,z)+yaw)/(2.*PI)+.5),.5-asin(clamp(y,-1.,1.))/PI));}';
  function sh(k,s){var o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error('sh');g.attachShader(P,o);}
  function init(){
    if(c)return !!g;c=document.createElement('canvas');c.id='intro';c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:5;cursor:pointer;transition:opacity .35s;touch-action:none';
    g=c.getContext('webgl',{alpha:false,antialias:false});if(!g)return false;
    try{P=g.createProgram();sh(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}');sh(g.FRAGMENT_SHADER,FS);g.linkProgram(P);g.useProgram(P);}catch(e){g=null;return false;}
    g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
    var l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
    ['k','d','yaw','pit'].forEach(function(n){U[n]=g.getUniformLocation(P,n)});
    g.bindTexture(g.TEXTURE_2D,g.createTexture());[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(function(a){g.texParameteri(g.TEXTURE_2D,a[0],a[1])});
    c.addEventListener('pointerdown',function(){if(st)st.skip=true;});
    return true;}
  function tex(i,w){var m=Math.min(w,g.getParameter(g.MAX_TEXTURE_SIZE)),k=document.createElement('canvas');k.width=m;k.height=m/2;k.getContext('2d').drawImage(i,0,0,m,m/2);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,k);k.width=k.height=0;}
  function img(s,w,f,bad){var i=new Image(),me=st;i.onload=function(){if(st===me){try{tex(i,w)}catch(e){}f();}};i.onerror=function(){if(st===me&&bad)bad();};i.src=s;}
  function draw(n){
    if(!st)return;raf=requestAnimationFrame(draw);var s=st,r=Math.min(devicePixelRatio||1,2),w=Math.round(innerWidth*r),h=Math.round(innerHeight*r),e=0,D=Math.PI/180;
    if(!s.on)return;if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h);}
    if(!s.t0)s.t0=n;
    if(s.big&&!s.t1&&(n-s.t0>700||s.skip))s.t1=n;
    if(s.t1){e=s.skip?1:Math.min(1,(n-s.t1)/2300);e=e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;}
    var v=s.view||{yaw:s.yaw,pitch:0,hfov:90},a=h/w,k0=1.05*Math.max(1,w/h),k1=Math.tan(v.hfov*D/2),k=Math.exp(Math.log(k0)*(1-e)+Math.log(k1)*e);
    g.uniform2f(U.k,k,k*a);g.uniform1f(U.d,1-e);g.uniform1f(U.pit,D*(-90*(1-e)+v.pitch*e));
    g.uniform1f(U.yaw,D*(v.yaw-(1-e)*(110-Math.min(n-s.t0,20000)*.006)));
    g.drawArrays(g.TRIANGLES,0,3);
    if(e>=1){cancelAnimationFrame(raf);raf=0;var f=s.done;st=null;c.style.opacity=0;c.style.pointerEvents='none';setTimeout(function(){if(!st)c.remove();},380);f&&f();}
  }
  function stop(){cancelAnimationFrame(raf);raf=0;st=null;if(c)c.remove();}
  return {
    start:function(small,yaw){stop();if(matchMedia('(prefers-reduced-motion: reduce)').matches||!init()||g.isContextLost())return false;
      st={yaw:yaw,on:false};c.style.opacity=1;c.style.pointerEvents='';document.body.appendChild(c);
      img(small,1024,function(){st.on=true;});raf=requestAnimationFrame(draw);return true;},
    go:function(src,view,done){if(!st){done();return;}st.view=view;st.done=done;img(src,4096,function(){st.on=st.big=true;},function(){stop();done();});},
    stop:stop};
})();
