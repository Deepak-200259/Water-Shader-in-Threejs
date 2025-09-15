import Experience from '../Experience.js'
import Environment from './Environment.js'
import Floor from './Floor.js'
import Fox from './Fox.js'
import WaterShader from './WaterShader.js'

export default class World
{
    constructor()
    {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        window.addEventListener('mousedown', () =>
        {
            document.querySelector('canvas.webgl').style.cursor = "url('textures/Angry Birds - Hand Move.cur'), auto";
        })
        window.addEventListener('mouseup', () =>
        {
            document.querySelector('canvas.webgl').style.cursor = "url('textures/HANDS CURSOR 2.cur'), auto";
        })
        // Wait for resources
        this.resources.on('ready', () =>
        {
            this.water = new WaterShader()
            // Setup
            // this.floor = new Floor()
            this.fox = new Fox()
            this.environment = new Environment()
        })
    }

    update()
    {
        if(this.fox)
            this.fox.update()
        this.water && this.water.update()
    }
}