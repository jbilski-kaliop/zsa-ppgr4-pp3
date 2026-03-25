import type Action from "./actions/Action";
import { routing, error404Action } from "../routing";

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

    for (const route of routing) {
      if (path.match(route.pattern)) {
        return route.action();
      }
    }

    return error404Action();
  }
}
