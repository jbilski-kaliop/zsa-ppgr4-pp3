import type Action from "./actions/Action";
import ContactAction from "./actions/ContactAction";
import Error404Action from "./actions/Error404Action";
import HomeAction from "./actions/HomeAction";

export default class App {
  public run(): void {
    this.determineAndRunAction();

    window.addEventListener("hashchange", () => {
      console.log("inside function");
      this.determineAndRunAction();
    });
  }

  private determineAndRunAction(): void {
    if (location.hash.length > 0) {
      const action = this.determineAction();
      action.execute();
    } else {
      location.hash = "/";
    }
  }

  private determineAction(): Action {
    const path = location.hash.replace("#", "");

    if (path == "/") {
      return new HomeAction();
    } else if (path == "/contact") {
      return new ContactAction();
    } else {
      return new Error404Action();
    }
  }
}
