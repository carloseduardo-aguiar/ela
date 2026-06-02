import Sidebar from "./Sidebar.tsx";
import Header from "./Header.tsx";
import {Outlet} from "react-router-dom";

interface LayoutProps {
    title: string,
}

export default function Layout({title}: LayoutProps) {
    const months = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];

    const days = [
        'Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'
    ]

    const currentDate = new Date();
    const currentMonth = months[currentDate.getMonth()];
    const currentYear = currentDate.getFullYear();
    const currentWeekDay = days[currentDate.getDay()];
    const currentMonthDay = currentDate.getDate();

    const currentDateFormated = `${currentWeekDay}, ${currentMonthDay} de ${currentMonth.toLocaleLowerCase()} de ${currentYear}`;

    return (
        <div className="w-full h-screen flex">
            <div className="w-55 h-full shrink-0">
                <Sidebar/>
            </div>

            <div className="flex-1 flex flex-col overflow-hidden min-w-0">
                <div className="h-20 shrink-0">
                    <Header title={title} currentDate={currentDateFormated}/>
                </div>

                <main className="flex-1 overflow-auto">
                    <Outlet/>
                </main>
            </div>
        </div>
    );
}