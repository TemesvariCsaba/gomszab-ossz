import { ParentViewElement } from "./parentViewElement.js";
import { ClassA } from "./classA.js";
import { ClassB } from "./classB.js";

const childA  = new ClassA("child")
const childB = new ClassB("childB")

childA.appendto(document.body)
childB.appendto(document.body)