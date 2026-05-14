type TooltipProps = {
    text: string,
}

export const Tooltip = ({text}: TooltipProps) => {
    return (
        <span className="absolute top-9 -right-5 px-3 py-1 bg-gray-900 text-white text-sm 
            font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity 
            whitespace-nowrap pointer-events-none">
            {text}
        </span>
    )
}
