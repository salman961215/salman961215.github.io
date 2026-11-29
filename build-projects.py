"""Regenerate the standalone project pages from research-data.js."""
from pathlib import Path
from html import escape
from urllib.parse import quote, urlsplit
import json
import re

ROOT = Path(__file__).resolve().parent
VERSION = "20261129-project-pages"
DATA = json.loads((ROOT / "research-data.js").read_text(encoding="utf-8").split("=", 1)[1].strip().rstrip(";"))
PROJECTS = DATA["projects"]
IDS = [p["id"] for p in PROJECTS]
assert len(set(IDS)) == len(IDS), "Duplicate project IDs"
assert all(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", pid) for pid in IDS)

def text(value):
    return escape(str(value or ""), quote=True)

def asset(value):
    value = str(value or "")
    parsed = urlsplit(value)
    if parsed.scheme:
        if parsed.scheme not in ("https", "http"):
            raise ValueError(f"Unsupported media URL: {value}")
        return text(value)
    if value.startswith(("/", "\\")) or ".." in Path(value).parts:
        raise ValueError(f"Invalid relative media URL: {value}")
    assert (ROOT / value).is_file(), value
    return text("../" + value)

def video_html(video, index):
    title = text(video.get("title") or f"Project demonstration {index + 1}")
    caption = f"<p>{text(video['caption'])}</p>" if video.get("caption") else ""
    kind = video.get("type")
    if kind == "file":
        poster = f' poster="{asset(video["poster"])}"' if video.get("poster") else ""
        player = f'<video controls controlsList="nodownload" playsinline preload="metadata" aria-label="{title}" src="{asset(video["src"])}"{poster}>Your browser does not support embedded video.</video>'
    elif kind == "youtube" and re.fullmatch(r"[\w-]{11}", video.get("id", "")):
        player = f'<iframe src="https://www.youtube-nocookie.com/embed/{text(video["id"])}" title="{title}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>'
    elif kind == "vimeo" and re.fullmatch(r"\d+", video.get("id", "")):
        player = f'<iframe src="https://player.vimeo.com/video/{text(video["id"])}" title="{title}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>'
    else:
        raise ValueError("Unsupported project video")
    return f'<figure class="media-item video-item">{player}<figcaption><strong>{title}</strong>{caption}</figcaption></figure>'

def project_html(project):
    pid = project["id"]
    title = text(project["title"])
    summary = text(project["summary"])
    image = project.get("image")
    main = next((i for i in project.get("images", []) if i["src"] == image), {})
    figure = ""
    if image:
        caption = f'<figcaption>{text(main["caption"])}</figcaption>' if main.get("caption") else ""
        figure = f'<figure class="project-detail-figure"><img src="{asset(image)}" alt="{text(project.get("imageAlt") or project["title"])}" draggable="false">{caption}</figure>'
    details = "".join(f"<p>{text(paragraph)}</p>" for paragraph in project.get("details", []))
    overview = f'<section class="project-overview"><h2>Overview</h2>{details}</section>' if details else ""
    videos = [v for v in [project.get("video"), *project.get("videos", [])] if v]
    seen = set()
    unique_videos = []
    for video in videos:
        key = (video.get("type"), video.get("src") or video.get("id"))
        if key not in seen:
            seen.add(key)
            unique_videos.append(video)
    videos = unique_videos
    demonstrations = '<section class="project-media" aria-label="Project demonstration videos"><h2>Demonstrations</h2><div class="video-gallery">' + "".join(video_html(v, i) for i, v in enumerate(videos)) + '</div></section>' if videos else ""
    images = [i for i in project.get("images", []) if i["src"] != image]
    figures = ""
    if images:
        items = []
        for item in images:
            caption = f'<figcaption>{text(item["caption"])}</figcaption>' if item.get("caption") else ""
            items.append(f'<figure class="media-item image-item"><img src="{asset(item["src"])}" alt="{text(item.get("alt") or project["title"])}" loading="lazy" draggable="false">{caption}</figure>')
        figures = '<section class="project-media" aria-label="Project images and diagrams"><h2>Figures</h2><div class="image-gallery">' + "".join(items) + '</div></section>'
    related = f'<section class="project-related"><h2>Related publications</h2><a href="../index.html?project={quote(pid)}#publications">View related papers in the publications list →</a></section>' if project.get("relatedPublicationIds") else ""
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#fbfcff">
  <title>{title} | Muhammad Salman</title>
  <meta name="description" content="{summary}">
  <link rel="canonical" href="https://salman961215.github.io/projects/{pid}.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../fonts/fonts.css">
  <link rel="stylesheet" href="../style.css?v={VERSION}">
  <script src="../project.js?v={VERSION}" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header wrapper">
    <a class="wordmark" href="../index.html#about">Muhammad Salman</a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="navigation">Menu <span aria-hidden="true">☰</span></button>
    <nav id="navigation" aria-label="Main navigation"><a href="../index.html#about">About</a><a href="../index.html#research">Research</a><a href="../index.html#publications">Publications</a><a href="../index.html#teaching">Teaching</a><a href="../Muhammad_Salman_CV.pdf" target="_blank" rel="noopener">Resume ↗</a></nav>
  </header>
  <main id="main" class="project-page wrapper">
    <a class="project-back" href="../index.html#research">← Back to research</a>
    <article>
      <p class="eyebrow">{text(project["eyebrow"])}</p>
      <h1>{title}</h1>
      <p class="lead">{summary}</p>
      {figure}
      {overview}
      {demonstrations}
      {figures}
      {related}
    </article>
    <div class="project-page-footer"><a href="mailto:m.salman600qureshi@gmail.com?subject={quote('Research enquiry: ' + project['title'])}">Get in touch ↗</a><a href="../index.html#research">All research projects →</a></div>
  </main>
  <footer class="wrapper"><p>© 2026 Muhammad Salman</p><a href="../Muhammad_Salman_CV.pdf" target="_blank" rel="noopener">Curriculum Vitae ↗</a></footer>
</body>
</html>
"""

if __name__ == "__main__":
    destination = ROOT / "projects"
    destination.mkdir(exist_ok=True)
    for project in PROJECTS:
        (destination / f'{project["id"]}.html').write_text(project_html(project), encoding="utf-8")
    print(f"Generated {len(PROJECTS)} standalone project pages.")
