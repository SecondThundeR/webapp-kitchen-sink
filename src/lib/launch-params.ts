const searchParams = new URLSearchParams(window.location.search);

export const launchMode = searchParams.get("mode");
