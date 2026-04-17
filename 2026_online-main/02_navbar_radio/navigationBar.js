
import { ParentViewElement } from "../01_inheritance/parentViewElement.js";

class navigationBar extends ParentViewElement{
    /**@type {ViewElementList[]} */
    #viewElementList
    constructor(){
        super("navbar")
        this.#viewElementList = []
        this.div.addEventListener('change', (e)=>{
            const radoiButtonValue = e.target.value
            this.activate(radoiButtonValue)
        })
    }
    /**
     * 
     * @param {string} label 
     * @param {ViewElement} viewElement 
     * @returns {void}
     */
    addViewElement(label, viewElement, ){
        this.#viewElementList.push(viewElement)
        const div = createRadioButton({id: viewElement.id, name: this.id, label})
        this.div.appendChild(div)
    }

    /**
     * 
     * @param {string} id 
     */
    activate(id){
        for(const viewElement of this.#viewElementList){
            viewElement.activate(id)
        }
        this.div.querySelector(`#${value}`).checked = true
    }
}

export {navigationBar}