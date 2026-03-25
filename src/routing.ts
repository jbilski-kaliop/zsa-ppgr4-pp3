import type Action from "./classes/actions/Action";
import BlogAction from "./classes/actions/BlogAction";
import ContactAction from "./classes/actions/ContactAction";
import Error404Action from "./classes/actions/Error404Action";
import HomeAction from "./classes/actions/HomeAction";

export const routing = [
  { pattern: new RegExp("^/$"), action: () => new HomeAction() },
  { pattern: "/contact", action: () => new ContactAction() },
  { pattern: new RegExp("^/blog"), action: () => new BlogAction() },
] as { pattern: string | RegExp; action: () => Action }[];

export const error404Action: () => Action = () => new Error404Action();
