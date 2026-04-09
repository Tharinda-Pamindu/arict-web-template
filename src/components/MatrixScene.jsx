import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function MatrixScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mountNode = mountRef.current
    if (!mountNode) {
      return undefined
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 120)
    camera.position.z = 40

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountNode.appendChild(renderer.domElement)

    const pointCount = 480
    const positions = new Float32Array(pointCount * 3)
    const scales = new Float32Array(pointCount)

    for (let i = 0; i < pointCount; i += 1) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 120
      positions[i3 + 1] = (Math.random() - 0.5) * 70
      positions[i3 + 2] = (Math.random() - 0.5) * 90
      scales[i] = Math.random()
    }

    const particlesGeometry = new THREE.BufferGeometry()
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))

    const particlesMaterial = new THREE.PointsMaterial({
      color: '#ff2a32',
      size: 0.26,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const particles = new THREE.Points(particlesGeometry, particlesMaterial)
    scene.add(particles)

    const lineMaterial = new THREE.LineBasicMaterial({
      color: '#8d1e21',
      transparent: true,
      opacity: 0.28,
    })

    const linePoints = []
    for (let i = 0; i < 55; i += 1) {
      linePoints.push(new THREE.Vector3((Math.random() - 0.5) * 80, (Math.random() - 0.5) * 50, (Math.random() - 0.5) * 30))
    }

    const lineGeometry = new THREE.BufferGeometry().setFromPoints(linePoints)
    const lines = new THREE.LineLoop(lineGeometry, lineMaterial)
    scene.add(lines)

    let pointerX = 0
    let pointerY = 0

    const onMouseMove = (event) => {
      pointerX = (event.clientX / window.innerWidth) * 2 - 1
      pointerY = (event.clientY / window.innerHeight) * 2 - 1
    }

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMouseMove)

    const clock = new THREE.Clock()

    const animate = () => {
      const elapsed = clock.getElapsedTime()

      particles.rotation.y = elapsed * 0.035
      particles.rotation.x = elapsed * 0.018
      lines.rotation.y = -elapsed * 0.03
      lines.rotation.x = elapsed * 0.022

      camera.position.x += (pointerX * 2.4 - camera.position.x) * 0.02
      camera.position.y += (-pointerY * 1.8 - camera.position.y) * 0.02
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    renderer.setAnimationLoop(animate)

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouseMove)
      renderer.setAnimationLoop(null)

      particlesGeometry.dispose()
      particlesMaterial.dispose()
      lineGeometry.dispose()
      lineMaterial.dispose()
      renderer.dispose()

      if (mountNode.contains(renderer.domElement)) {
        mountNode.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div className="matrix-scene" ref={mountRef} aria-hidden="true" />
}

export default MatrixScene
