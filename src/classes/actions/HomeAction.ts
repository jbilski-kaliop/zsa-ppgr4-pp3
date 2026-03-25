import Action from "./Action";

export default class HomeAction extends Action {
  public execute(): void {
    console.log("This is HOME");
  }
}
