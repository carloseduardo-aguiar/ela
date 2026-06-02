import Button from "../ui/Button.tsx";

interface HeaderProps {
    title: string,
    currentDate: string,
}

export default function Header({title, currentDate}: HeaderProps) {
    return (
        <header className="flex flex-row justify-between w-full h-full">
            <div className="header-content flex flex-row justify-between h-full w-full">
                <div className="flex flex-col items-start">
                    <h2 className="text-primary font-primary header-title">{title}</h2>
                    <span className="text-muted font-secondary header-subtitle">{currentDate}</span>
                </div>

                <div className="flex flex-row justify-center gap-4 pt-2">
                    <Button
                        icon={
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                 stroke="currentColor" stroke-width="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        }
                    />

                    <Button
                        icon={
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                 stroke="currentColor" stroke-width="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                            </svg>
                        }
                    />
                </div>
            </div>
        </header>
    )
}