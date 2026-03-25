import Action from "./Action";

export default class ContactAction extends Action {
  public execute(): void {
    console.log("This is Contact page");
  }
}
