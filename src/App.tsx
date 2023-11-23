import './globals.css'
import {Route, Routes} from "react-router-dom";
import RootLayout from "@/_root/RootLayout.tsx";
import {Book, Home} from "@/_root/pages";

const App = () => {
    return (
        <main className="flex h-screen bg-black">
            <Routes>
                <Route element={<RootLayout />}>
                    <Route index element={<Home />} />
                    <Route path="/book" element={<Book />} />
                </Route>
            </Routes>
        </main>
    );
};

export default App;
