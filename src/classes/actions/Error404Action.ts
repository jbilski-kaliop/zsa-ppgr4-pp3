import Action from "./Action";

export default class Error404Action extends Action {
  public execute(): void {
    console.log("404 not found");
  }
}
