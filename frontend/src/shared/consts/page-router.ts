class PageRouter {
  HOME = "/";
  AUTH = "/auth";
  SETTING = "/setting";
  PROFILE = "/profile";

  PROFILE_USER(user: string) {
    return `/profile/${user}`;
  }
}

export const pageRouter = new PageRouter();
