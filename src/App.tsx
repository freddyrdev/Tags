import { Tags } from './components/ui/tags/Tags'

export const App = () => {
    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "90vh", gap: 10}}>
            <Tags color="#21a887ff" text='Tacos' rounded={ true } uppercase={ false } size='md'/>
            <Tags color="#2f810eff" text='Natural' rounded={ true } uppercase={ false } size='md'/>
            <Tags color="#ffbb00ff" text='Hamburguesa' rounded={ true } uppercase={ false } size='md'/>
            <Tags color="#a86f4eff" text='Nutella' rounded={ true } uppercase={ false } size='md'/>
            <Tags color="#d345d3ff" text='Pastel' rounded={ true } uppercase={ false } size='md'/>
        </div>
    )
}