interface Props {
    quote: string;
    source: string;
}

export default function VerbatimQuote({ quote, source }: Props) {
    return (
        <blockquote className="cs-quote at_fade_anim">
            <p className="mb-2">&ldquo;{quote}&rdquo;</p>
            <cite className="cs-quote__source">{source}</cite>
        </blockquote>
    );
}
