interface Props {
    title: string;
    docType: string;
    docTitle: string;
    docBody: string;
    tags: string[];
}

export default function ContentStudioPreview({ title, docType, docTitle, docBody, tags }: Props) {
    return (
        <div className="cs-studio at_fade_anim" aria-label={`Fisga Content Studio document preview: ${docType}`}>
            <div className="cs-studio__bar">
                <span className="cs-studio__dot cs-studio__dot--red" aria-hidden="true" />
                <span className="cs-studio__dot cs-studio__dot--yellow" aria-hidden="true" />
                <span className="cs-studio__dot cs-studio__dot--green" aria-hidden="true" />
                <span className="cs-studio__title">{title}</span>
            </div>
            <div className="cs-studio__body">
                <div className="cs-studio__doctype text-uppercase">{docType}</div>
                <div className="cs-studio__doctitle">{docTitle}</div>
                <p className="cs-studio__docbody">{docBody}</p>
                <div className="cs-studio__tags">
                    {tags.map((tag) => (
                        <span key={tag} className="cs-studio__tag">{tag}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
