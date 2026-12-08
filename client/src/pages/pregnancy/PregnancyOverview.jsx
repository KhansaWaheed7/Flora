import LocalizedText from "../../components/common/LocalizedText";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import PageLayout from "../../layouts/PageLayout";
import {
  getPregnancyDashboard,
  formatDate,
  trimesterLabel,
} from "../../services/pregnancy.service";

export default function PregnancyOverview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getPregnancyDashboard();
        setData(res || null);
      } catch (err) {
        setError("Could not load your pregnancy overview.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <PageLayout
      title="Pregnancy Overview"
      subtitle="Overview of your current pregnancy."
      backTo="/pregnancy"
    >
      {loading && <p className="text-sm text-[#8F8C8C]"><LocalizedText text={"Loading..."} leading={""} trailing={""} /></p>}
      {error && (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}
      {!loading && !error && !data && (
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-[#8F8C8C] shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
          <LocalizedText text={"No active pregnancy found."} leading={""} trailing={" "} /></div>
      )}

      {!loading && !error && data && (
        <div className="mx-auto max-w-lg space-y-4">
          <div className="rounded-2xl bg-white p-5 shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
            <h2 className="mb-4 font-display text-sm font-semibold text-[#0D0D0D]">
              <LocalizedText text={"Pregnancy Summary"} leading={""} trailing={" "} /></h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#8F8C8C]"><LocalizedText text={"Current Week"} leading={""} trailing={""} /></span>
                <span className="font-semibold text-[#0D0D0D]">
                  {data.pregnancy?.currentWeek} <LocalizedText text={"Weeks"} leading={""} trailing={" "} /></span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8F8C8C]"><LocalizedText text={"Trimester"} leading={""} trailing={""} /></span>
                <span className="font-semibold text-[#0D0D0D]">
                  {trimesterLabel[data.pregnancy?.trimester] || "-"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8F8C8C]"><LocalizedText text={"Due Date"} leading={""} trailing={""} /></span>
                <span className="font-semibold text-[#0D0D0D]">
                  {formatDate(data.pregnancy?.dueDate)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8F8C8C]"><LocalizedText text={"Weeks Remaining"} leading={""} trailing={""} /></span>
                <span className="font-semibold text-[#0D0D0D]">
                  {data.weeksRemaining ?? "-"} <LocalizedText text={"Weeks"} leading={""} trailing={" "} /></span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8F8C8C]"><LocalizedText text={"Pregnancy Progress"} leading={""} trailing={""} /></span>
                <span className="font-semibold text-[#0D0D0D]">
                  {data.progress ?? "-"}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8F8C8C]"><LocalizedText text={"Pregnancy Status"} leading={""} trailing={""} /></span>
                <span className="font-semibold text-green-600"><LocalizedText text={"Active"} leading={""} trailing={""} /></span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#FEE4EB]">
              <Heart className="h-7 w-7 text-[#F33B7D]" />
            </div>
            <p className="text-sm font-semibold text-[#0D0D0D]">
              <LocalizedText text={"You are in your"} leading={""} trailing={""} />{" "}
              {trimesterLabel[data.pregnancy?.trimester] || "-"}
            </p>
            <p className="mt-1 text-xs text-[#8F8C8C]">
              <LocalizedText text={"Your baby is growing beautifully!"} leading={""} trailing={" "} /></p>
            <p className="mt-3 text-xs text-[#B8AEB2]">
              <LocalizedText text={"Stay consistent with your prenatal care and follow a healthy\r\n              lifestyle."} leading={""} trailing={" "} /></p>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
