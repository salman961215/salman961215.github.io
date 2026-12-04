"""Generate homepage content and standalone project pages from research-data.js."""
from pathlib import Path
from html import escape
from urllib.parse import quote, urlsplit
import json
import re

ROOT = Path(__file__).resolve().parent
VERSION = "20261129-search-video"
STYLE_VERSION = "20261204-funding"
SITE_URL = "https://salman961215.github.io/"
# Baseline publication date; record later content changes per URL below.
CONTENT_UPDATED = "2026-11-29"
PAGE_UPDATED = {
    SITE_URL: "2026-12-04",
    SITE_URL + "projects/witr.html": "2026-12-03",
    SITE_URL + "projects/plant-perception.html": "2026-12-04",
}
DATA = json.loads((ROOT / "research-data.js").read_text(encoding="utf-8").split("=", 1)[1].strip().rstrip(";"))
PROJECTS = DATA["projects"]
IDS = [p["id"] for p in PROJECTS]
FUNDED_PROJECTS = DATA.get("fundedProjects", [])
assert all(funding["projectId"] in IDS for funding in FUNDED_PROJECTS), "Unknown funded project reference"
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

def file_player(video, title, *, autoplay=False, homepage=False, css_class=""):
    media_url = home_asset if homepage else asset
    poster = f' poster="{media_url(video["poster"])}"' if video.get("poster") else ""
    playback = " autoplay muted loop" if autoplay else ""
    class_attr = f' class="{text(css_class)}"' if css_class else ""
    return f'<video{class_attr} controls controlsList="nodownload" playsinline{playback} preload="metadata" aria-label="{text(title)}" src="{media_url(video["src"])}"{poster}>Your browser does not support embedded video.</video>'

def featured_video(project):
    featured = [v for v in [project.get("video"), *project.get("videos", [])] if v and v.get("featured")]
    assert len(featured) <= 1, f'Multiple featured videos for {project["id"]}'
    if featured:
        assert featured[0].get("type") == "file", "Featured autoplay videos must be local files"
    return featured[0] if featured else None

def video_html(video, index, *, featured=False):
    title = text(video.get("title") or f"Project demonstration {index + 1}")
    caption = f"<p>{text(video['caption'])}</p>" if video.get("caption") else ""
    kind = video.get("type")
    if kind == "file":
        player = file_player(video, video.get("title") or f"Project demonstration {index + 1}", autoplay=featured)
    elif kind == "youtube" and re.fullmatch(r"[\w-]{11}", video.get("id", "")):
        player = f'<iframe src="https://www.youtube-nocookie.com/embed/{text(video["id"])}" title="{title}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>'
    elif kind == "vimeo" and re.fullmatch(r"\d+", video.get("id", "")):
        player = f'<iframe src="https://player.vimeo.com/video/{text(video["id"])}" title="{title}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>'
    else:
        raise ValueError("Unsupported project video")
    return f'<figure class="media-item video-item{" project-lead-video" if featured else ""}">{player}<figcaption><strong>{title}</strong>{caption}</figcaption></figure>'

def home_asset(value):
    url = asset(value)
    return url[3:] if url.startswith("../") else url

def project_card(project):
    pid = project["id"]
    image = ""
    featured = featured_video(project)
    if featured:
        image = f'<div class="project-art image-fit-cover">{file_player(featured, project["title"] + ": " + featured["title"], autoplay=True, homepage=True, css_class="project-image")}</div>'
    elif project.get("image"):
        fit = "cover" if project.get("imageFit") == "cover" else "contain"
        image = f'<div class="project-art image-fit-{fit}"><img class="project-image" src="{home_asset(project["image"])}" alt="{text(project.get("imageAlt") or project["title"])}" loading="lazy" draggable="false"></div>'
    videos = [v for v in [project.get("video"), *project.get("videos", [])] if v]
    count = len({(v.get("type"), v.get("src") or v.get("id")) for v in videos})
    video_label = f'{count} video{"s" if count != 1 else ""}' if count else ""
    related = ",".join(project.get("relatedPublicationIds", []))
    return f'<article class="project-card {"" if image else "text-only"}" data-project-id="{pid}" data-category="{text(project["category"])}" data-related-publications="{text(related)}">{image}<div class="project-body"><div class="project-meta"><span>{text(project["eyebrow"])}</span></div><h3>{text(project["title"])}</h3><p>{text(project["summary"])}</p><div class="project-bottom"><a class="project-open" href="projects/{pid}.html" data-project="{pid}" aria-label="View {text(project["title"])} project">View project <span aria-hidden="true">→</span></a><span class="video-status">{video_label}</span></div></div></article>'

def publication_entry(publication):
    pub = publication
    authors = text(pub["authors"]).replace("Salman, M.", "<strong>Salman, M.</strong>")
    status = f' <span class="pub-status">{text(pub["status"])}</span>' if pub["status"] != "published" else ""
    doi = f'<a class="pub-doi" href="https://doi.org/{quote(pub["doi"], safe="/")}" target="_blank" rel="noopener" aria-label="Read {text(pub["title"])} via DOI">DOI ↗</a>' if pub.get("doi") else ""
    return f'<article class="publication" id="publication-{text(pub["id"])}" data-publication-id="{text(pub["id"])}" data-status="{text(pub["status"])}"><span class="pub-year">{pub.get("year") or "—"}</span><div><h3 class="pub-title">{text(pub["title"])}</h3><p class="pub-authors">{authors}</p><p class="pub-venue">{text(pub["venue"])}{status}</p></div>{doi}</article>'

def funding_entry(funding, *, project_page=False):
    link = '<a class="section-link" href="../index.html#funded-projects">All funded projects →</a>' if project_page else f'<a class="section-link" href="projects/{quote(funding["projectId"])}.html#funding">View related research →</a>'
    return f'<article class="funded-project"><h3>{text(funding["title"])}</h3><p class="funding-meta">Funded by <strong>{text(funding["funder"])}</strong> · <strong>{text(funding["funding"])}</strong> · {text(funding["agreement"])}</p><p class="funding-roles"><strong>Principal investigator:</strong> {text(funding["principalInvestigator"])} · <strong>My role:</strong> {text(funding["role"])}</p><p>{text(funding["contribution"])}</p><p><strong>Scope:</strong> {text(funding["scope"])}</p>{link}</article>'

def render_homepage():
    path = ROOT / "index.html"
    html = path.read_text(encoding="utf-8")
    blocks = {
        "PROJECTS": "\n".join(project_card(project) for project in PROJECTS),
        "FUNDED_PROJECTS": "\n".join(funding_entry(funding) for funding in FUNDED_PROJECTS),
        "PUBLICATIONS": "\n".join(publication_entry(pub) for pub in sorted(DATA["publications"], key=lambda pub: pub.get("year") or 0, reverse=True)),
        "SKILLS": "\n".join(f'<div class="skill-group"><h4>{text(group["label"])}</h4><p>{" · ".join(text(item) for item in group["items"])}</p></div>' for group in DATA["skills"] if group["label"] != "Languages"),
    }
    for name, content in blocks.items():
        start, end = f"<!-- {name}:START -->", f"<!-- {name}:END -->"
        assert html.count(start) == html.count(end) == 1, f"Missing or duplicate {name} build markers"
        before, remaining = html.split(start, 1)
        _, after = remaining.split(end, 1)
        html = before + start + "\n" + content + "\n" + end + after
    html = re.sub(r'(<span id="project-count">).*?(</span>)', lambda match: match[1] + str(len(PROJECTS)) + match[2], html)
    path.write_text(html, encoding="utf-8")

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
    funding_entries = "".join(funding_entry(funding, project_page=True) for funding in FUNDED_PROJECTS if funding["projectId"] == pid)
    funding_section = f'<section id="funding" class="project-funding" aria-labelledby="funding-title"><h2 id="funding-title">Funded project</h2>{funding_entries}</section>' if funding_entries else ""
    videos = [v for v in [project.get("video"), *project.get("videos", [])] if v]
    seen = set()
    unique_videos = []
    for video in videos:
        key = (video.get("type"), video.get("src") or video.get("id"))
        if key not in seen:
            seen.add(key)
            unique_videos.append(video)
    featured = featured_video(project)
    hero = video_html(featured, 0, featured=True) if featured else figure
    videos = [v for v in unique_videos if not featured or (v.get("type"), v.get("src") or v.get("id")) != (featured.get("type"), featured.get("src") or featured.get("id"))]
    demonstrations = '<section class="project-media" aria-label="Project demonstration videos"><h2>Demonstrations</h2><div class="video-gallery">' + "".join(video_html(v, i) for i, v in enumerate(videos)) + '</div></section>' if videos else ""
    images = [i for i in project.get("images", []) if i["src"] != image]
    if featured and image:
        images.insert(0, {"src": image, "alt": project.get("imageAlt") or project["title"], **main})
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
  <title>{title} | Muhammad Salman | Robotics Research</title>
  <meta name="description" content="{summary}">
  <link rel="canonical" href="{SITE_URL}projects/{pid}.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../fonts/fonts.css">
  <link rel="stylesheet" href="../style.css?v={STYLE_VERSION}">
  <script src="../project.js?v={VERSION}" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header wrapper">
    <a class="wordmark" href="../index.html#about">Muhammad Salman</a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="navigation" hidden>Menu <span aria-hidden="true">☰</span></button>
    <nav id="navigation" aria-label="Main navigation"><a href="../index.html#about">About</a><a href="../index.html#research">Research</a><a href="../index.html#publications">Publications</a><a href="../index.html#teaching">Teaching</a><a href="../Muhammad_Salman_CV.pdf" target="_blank" rel="noopener">Resume ↗</a></nav>
  </header>
  <main id="main" class="project-page wrapper">
    <a class="project-back" href="../index.html#research">← Back to research</a>
    <article>
      <p class="eyebrow">{text(project["eyebrow"])}</p>
      <h1>{title}</h1>
      <p class="lead">{summary}</p>
      {hero}
      {overview}
      {funding_section}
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
    render_homepage()
    urls = [SITE_URL, *[f"{SITE_URL}projects/{pid}.html" for pid in IDS]]
    sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    sitemap += "".join(f"  <url><loc>{text(url)}</loc><lastmod>{PAGE_UPDATED.get(url, CONTENT_UPDATED)}</lastmod></url>\n" for url in urls)
    (ROOT / "sitemap.xml").write_text(sitemap + "</urlset>\n", encoding="utf-8")
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE_URL}sitemap.xml\n", encoding="utf-8")
    print(f"Generated {len(PROJECTS)} standalone project pages and homepage entries for {len(DATA['publications'])} publications.")
