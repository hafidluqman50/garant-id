import { Route, Routes } from "react-router-dom";
import { AppLayout } from "@/layouts/AppLayout";
import { HomePage } from "@/pages/Home";
import { MerchantPage } from "@/pages/Merchant";
import { CustomerPage } from "@/pages/Customer";
import { PassportPage } from "@/pages/Passport";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/merchant" element={<MerchantPage />} />
        <Route path="/customer" element={<CustomerPage />} />
        <Route path="/passport/:tokenId" element={<PassportPage />} />
      </Route>
    </Routes>
  );
}
