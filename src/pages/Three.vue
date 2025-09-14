<script setup lang="ts">
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { Tween, Easing } from '@tweenjs/tween.js'

//global
let objs = []
// 载入模型
const loader = new GLTFLoader()
loader.load('./models/model_tourbox.glb', gltf => {
  //玻璃
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x8330b9,
    metalness: 0,
    roughness: 0,
    transmission: .14,
    transparent: true
  });
  gltf.scene.traverse((Obj3D) => {
    //console.log(Obj3D.name)
    if (Obj3D.name === 'gunlun_NEW') {
      Obj3D.material = glassMaterial
      objs.push(Obj3D)
    }
  })

  afterLoadModel(gltf)
})



function afterLoadModel(gltf: any) {
  // scene,camera
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.set(0.1, 4, 3.4)
  camera.lookAt(0, 0, 0)


  // Object3D..
  let tourbox = gltf.scene
  tourbox.position.set(-1.6,0,1.8)
  scene.add(tourbox)







  const light5 = new THREE.DirectionalLight(0xffffff, 1);
  light5.position.set(0, 2, 0);
  scene.add(light5);
  const light5_1 = new THREE.DirectionalLight(0xffffff, 1);
  light5.position.set(1, 3, 1);
  scene.add(light5_1);
  const light10 = new THREE.DirectionalLight(0xffffff, 1);
  light10.position.set(0, -5, 0);
  scene.add(light10);





  // helpers
  let AxesH = new THREE.AxesHelper(1)
  scene.add(AxesH)
  let GridH = new THREE.GridHelper()
  scene.add(GridH)
  // let CameraH=new THREE.CameraHelper(camera)
  // scene.add(CameraH)

  // renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(window.devicePixelRatio)
  const canvasSize=1
  renderer.setSize(window.innerWidth * canvasSize, window.innerHeight * canvasSize);
  renderer.setClearColor('#000')
  scene.background = new THREE.Color(0x333333)
  scene.environment = new THREE.Color(0xffffff)

  let elTHREEcanvas = renderer.domElement
  elTHREEcanvas.classList.add('canvas_el_three')
  let elWrap = document.querySelector('.wrap_canvas') as HTMLDivElement

  elWrap.appendChild(elTHREEcanvas)


  // Tween..
  let rotationX = [
    {
      x: 0
    },
    {
      x: Math.PI * 3
    }
  ]


  // .yoyo(true)
  const tween = new Tween(rotationX[0]).to(rotationX[1], 3000).delay(2e3).easing(Easing.Cubic.Out).repeat(Infinity)
  tween.onUpdate((plainObj) => {
    // console.log('what tween?',plainObj)
    objs[0].rotation.x = plainObj.x
  })
  tween.start()


  // raf & orbit
  function animate(renderer, scene, camera) {
    // https://web.archive.org/web/20220601192930/http://learningthreejs.com/blog/2011/08/17/tweenjs-for-smooth-animation/
    // Then we periodically update the tweens we got. This code fits well in the render loop.
    tween.update()

    requestAnimationFrame(() => {
      animate(renderer, scene, camera)
    })
    renderer.render(scene, camera)
  }
  animate(renderer, scene, camera)
  var controls = new OrbitControls(camera, renderer.domElement)
  controls.update()

}


</script>

<template>
  <div class="ThreeDotVue">
    <section class="wrap_canvas"></section>
  </div>
</template>

<style scoped>
.ThreeDotVue{
  margin: -40px;
}
.wrap_canvas {
  box-sizing: border-box;
  border: 4px solid black;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
  height: 100vh;
}
</style>
