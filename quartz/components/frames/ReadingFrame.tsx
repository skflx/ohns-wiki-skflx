import { PageFrame, PageFrameProps } from "./types";
import NoteContents from "../NoteContents";
import NoteFeedback from "../NoteFeedback";
import NoteList, { isList } from "../NoteList";
import { LinkedFrom, nameOf } from "../NoteRows";
import NoteSources from "../NoteSources";

/**
 * sk: the site's Reading page. A note is its contents on the left and one column of text, with
 * everything about the note after it. Home, folder and tag pages are the Finder and its rows.
 */
export const ReadingFrame: PageFrame = {
  name: "reading",
  render({
    componentData,
    beforeBody,
    pageBody: Content,
    afterBody,
    left,
    footer,
  }: PageFrameProps) {
    const { fileData } = componentData;
    const list = isList(fileData.slug);
    const { name, sub } = nameOf(fileData);
    return (
      <>
        {left.map((BodyComponent) => (
          <BodyComponent {...componentData} />
        ))}
        {!list && <NoteContents {...componentData} />}
        <main class="center">
          {list ? (
            <>
              <NoteList {...componentData} />
              {fileData.slug === "index" && (
                <details class="after" id="syllabus">
                  <summary class="after-head">
                    Full syllabus and on-call topics
                  </summary>
                  <Content {...componentData} />
                </details>
              )}
            </>
          ) : (
            <>
              <div class="note-head popover-hint">
                <h1 class="article-title">{name}</h1>
                {sub && <p class="note-lede">{sub}</p>}
                {beforeBody.map((BodyComponent) => (
                  <BodyComponent {...componentData} />
                ))}
              </div>
              <Content {...componentData} />
              <NoteSources {...componentData} />
              <LinkedFrom {...componentData} />
              {afterBody.map((BodyComponent) => (
                <BodyComponent {...componentData} />
              ))}
              <NoteFeedback {...componentData} />
            </>
          )}
        </main>
        {footer.map((FooterComponent) => (
          <FooterComponent {...componentData} />
        ))}
      </>
    );
  },
};
