const scrollRectIntoView = (
  targetRectId: string,
  scrollRectEl: string | Window
) => {
  const targetEl = document.getElementById(targetRectId);
  if (!targetEl) return;
  if (typeof scrollRectEl === "string") {
    const scrollEl = document.getElementById(scrollRectEl);
    scrollEl?.scrollTo({
      behavior: "smooth",
      left: 0,
      top: targetEl.offsetTop,
    });
  } else {
    window?.scrollTo({
      behavior: "smooth",
      left: 0,
      top: targetEl.offsetTop,
    });
  }
  targetEl?.scrollIntoView({ behavior: "smooth" });
};

export { scrollRectIntoView };
