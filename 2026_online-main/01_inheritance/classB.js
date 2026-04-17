import { ParentViewElement } from "./parentViewElement.js";
 class ClassB extends ParentViewElement{
    constructor(id){
        super(id)

        this.div.classList.add("card")
        this.div.innerText = "classB"
        
    }
 }

 export {ClassB}