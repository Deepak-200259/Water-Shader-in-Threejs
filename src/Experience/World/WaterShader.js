import { Water } from "three/examples/jsm/Addons.js"
import Experience from "../Experience.js"
import * as THREE from "three"
export default class WaterShader {
    constructor() {
        this.experience = new Experience()
        const waterGeometry = new THREE.PlaneGeometry( 10000, 10000 );
        this.water = new Water(waterGeometry, 
            {
                textureWidth: 512,
                textureHeight: 512,
                waterNormals: new THREE.TextureLoader().load( 'textures/waternormals.jpg', function ( texture ) {
                    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
                } ),
                sunDirection: new THREE.Vector3(),
                sunColor: 0xffffff,
                waterColor: 0x001e0f,
                distortionScale: 3,
                fog: this.experience.scene.fog !== undefined
            }
        )
        this.water.material.uniforms['size'].value = 1
        this.water.rotation.x = - Math.PI / 2
        this.experience.scene.add(this.water)
    
        if(this.experience.debug.active) {
            const waterUniforms = this.water.material.uniforms;

				const folderWater = this.experience.debug.ui.addFolder( 'Water' );
				folderWater.add( waterUniforms.distortionScale, 'value', 0, 8, 0.1 ).name( 'distortionScale' );
				folderWater.add( waterUniforms.size, 'value', 0.1, 10, 0.1 ).name( 'size' );
				folderWater.open();
        }
    }

    update() {
        this.water.material.uniforms[ 'time' ].value += 1.0 / 60.0
    }
}