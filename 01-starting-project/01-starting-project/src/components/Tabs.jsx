export default function Tabs({ children, tabs, container = "menu" }) {
    const ButtonsContainer = container;
    return (
        <>
            <ButtonsContainer>
                {tabs}
            </ButtonsContainer>
            {children}
        </>
    );
}