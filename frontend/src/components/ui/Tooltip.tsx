type TooltipProps = {
    text: string,
}

export const Tooltip = ({text}: TooltipProps) => {
    return (
        <span className="absolute top-10 -right-2 p-2 bg-gray-900 text-white text-xs 
            font-semibold rounded-md opacity-0 group-hover:opacity-100 transition-opacity 
            pointer-events-none">
            {text}
        </span>
    )
}
