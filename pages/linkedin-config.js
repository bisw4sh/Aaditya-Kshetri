/*
 * LinkedIn feed settings for the Portfolio page.
 *
 * LinkedIn does not offer a free public API for reading a personal profile's
 * posts, so there are two ways to get your posts onto the page:
 *
 * OPTION A — Auto-sync widget (new posts show up on their own)
 *   1. Sign up free at https://www.sociablekit.com (or https://elfsight.com)
 *   2. Create a "LinkedIn Profile Posts" widget for your profile
 *   3. Copy the widget/embed ID and paste it into `widget.id` below
 *      and set `widget.provider` to "sociablekit" or "elfsight".
 *
 * OPTION B — Pick posts by hand (no sign-up, uses LinkedIn's official embed)
 *   1. Open the post on LinkedIn, click "..." → "Embed this post"
 *   2. Copy the code (or just the post URL) and paste it into `posts` below.
 *      Newest first. Any of these formats work:
 *        "https://www.linkedin.com/posts/aaditya-kshetri_xyz-activity-7234567890123456789-AbCd"
 *        "https://www.linkedin.com/feed/update/urn:li:activity:7234567890123456789/"
 *        "urn:li:share:7234567890123456789"
 *        '<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:7234..." ...></iframe>'
 *
 * If the widget ID is set, the widget is used. Otherwise the `posts` list is used.
 */
window.LINKEDIN_FEED = {
  profileUrl: "https://www.linkedin.com/in/aaditya-kshetri-14261922b/",

  widget: {
    provider: "", // "sociablekit" | "elfsight" | ""
    id: "",
  },

  posts: [
    // "paste a LinkedIn post URL or embed code here",
  ],
};
