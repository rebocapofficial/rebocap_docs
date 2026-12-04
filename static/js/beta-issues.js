(() => {
  const openDialog = (id) => {
    const dialog = document.getElementById(id);
    if (!dialog || dialog.open) return;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  };

  const setContinueHref = (dialog, href) => {
    const continueLink = dialog?.querySelector("[data-beta-continue]");
    if (continueLink && href) continueLink.href = href;
  };

  document.addEventListener("click", (event) => {
    const downloadLink = event.target.closest("a[data-beta-download]");
    if (downloadLink) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const dialog = document.getElementById(downloadLink.getAttribute("data-beta-download"));
      if (!dialog) return;
      event.preventDefault();
      setContinueHref(dialog, downloadLink.href);
      openDialog(dialog.id);
      return;
    }

    const trigger = event.target.closest("[data-beta-dialog]");
    if (trigger) {
      event.preventDefault();
      openDialog(trigger.getAttribute("data-beta-dialog"));
      return;
    }

    const close = event.target.closest("[data-beta-dialog-close]");
    if (close) {
      const dialog = close.closest("dialog");
      if (dialog) dialog.close();
      return;
    }

    const continueLink = event.target.closest("[data-beta-continue]");
    if (continueLink) {
      continueLink.closest("dialog")?.close();
    }
  });

  document.querySelectorAll("dialog.os-beta-issues-dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
})();
