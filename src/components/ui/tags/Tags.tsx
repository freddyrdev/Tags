interface TagsProps {
    color: string,              // color de las letras
    text: string,               // Texto requerido
    size?: 'sm' | 'md' | 'lg',
    uppercase?: boolean,
    rounded?: boolean,
}

interface colorHEXProps {
    hex: string,
    alpha: number
}

function colorHEX ({ hex, alpha = 1 }: colorHEXProps ):string {
    if (!hex) return `rgba(0, 0, 0, ${alpha})`
    hex = hex.replace("#", "").trim()

    if( hex.length === 3){
        hex = hex.split("").map(c => c + c).join("")
    }

    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)

    return `rgba(${ r }, ${ g }, ${ b }, ${ alpha })`
}

export const Tags = ({
    color,
    text,
    size = 'md',
    uppercase = false,
    rounded = true,
}:TagsProps) => {
    const backgroundColor = colorHEX({ hex: color, alpha: 0.2 })

    const currentSize = sizeStyles[ size ]

    const styles: React.CSSProperties = {
        backgroundColor: backgroundColor,
        borderRadius: rounded ? 10: 0,
        textTransform: uppercase ? "uppercase": "inherit",
        ...TagStyle,
        ...currentSize,
        color,
    }

    const pointerStyle: React.CSSProperties = {
        backgroundColor: colorHEX({ hex: color, alpha: 0.6 }),
        ...stylesSecundary,
    }

    return (
        <div style={{ display: "inline-block" }}>
            <div style={ styles }> 
                <span style={ pointerStyle }></span> 
                { text }
            </div>
        </div>
    )
}

const TagStyle: React.CSSProperties = {
    fontFamily: "sans-serif",
    fontWeight: 600,
    position: "relative",
    display: "flex",
    gap: 4,
    alignItems: "center",
    userSelect: "none",
    transition: ".3s ease all"
}

const stylesSecundary: React.CSSProperties = {
    width: 10,
    height: 10,
    borderRadius: "50%",
}

const sizeStyles = {
    sm: {
        padding: "2px 5px",
        fontSize: 10,
    },
    md: {
        padding: "3px 7px",
        fontSize: 12,
    },
    lg: {
        padding: "5px 10px",
        fontSize: 16,
    }
};
