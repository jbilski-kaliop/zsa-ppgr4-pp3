import Action from "./Action";

export default class BlogAction extends Action {
  public execute(): void {
    console.log("This is Blog page");
    const pattern = new RegExp("/blog/?(.*)");

    console.log(window.location.hash.replace("#", ""));
    console.log(pattern.exec(window.location.hash.replace("#", "")));
  }
}
