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
}
export {ParentViewElement}