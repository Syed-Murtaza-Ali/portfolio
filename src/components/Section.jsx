import Container from "./Container";

function Section({ id, children, className = "" }) {
    return (
        <section
            id={id}
            className={`relative py-32 ${className}`}
        >
            <Container>{children}</Container>
        </section>
    );
}

export default Section;