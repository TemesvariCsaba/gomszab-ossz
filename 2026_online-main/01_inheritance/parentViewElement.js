class ParentViewElement{
    /** @type {string} */
    #id
    /** @type {HTMLDivElement} */
    #div

    /**
     * 
     * @param {string} id 
     */
    constructor(id){
        this.#id = id
        this.#div = document.createElement("div")
        this.#div.id = id

        const p = document.createElement("div")
        p.innerText = "id: "+id
        p.classList.add("head")
        this.#div.appendChild(p)

    }
    /**
     * @returns {HTMLDivElement}
     */
    get div(){
        return this.#div
    }
    /**
     * 
     * @param {HTMLElement} parent 
     * @returns {void}
     */
    appendto(parent){
        parent.appendChild(this.#div)
        

    }
    activate(id){
        if(this.id ==id){
            id.classList.remove("hidden")
        }
    }
}
export {ParentViewElement}