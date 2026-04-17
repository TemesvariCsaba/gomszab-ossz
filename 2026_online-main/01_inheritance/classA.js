import { ParentViewElement } from "./parentViewElement.js";
 class ClassA extends ParentViewElement{
    /** @type {HTMLDivElement} */
    constructor(id){
        super(id)
        
        this.div.classList.add("card")
        this.div.innerText = "classA"
    }
 }

 export {ClassA}