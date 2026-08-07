import { Product } from "@/types/firebase";
import { TreePine, Palette, Clock, ShieldCheck, Paintbrush, Users } from "lucide-react";

const getIcon = (iconStr: string) => {
  switch (iconStr) {
    case "forest": return <TreePine className="w-8 h-8 text-primary-stitch" strokeWidth={1.5} />;
    case "texture": return <Palette className="w-8 h-8 text-primary-stitch" strokeWidth={1.5} />;
    case "schedule": return <Clock className="w-8 h-8 text-primary-stitch" strokeWidth={1.5} />;
    case "verified": return <ShieldCheck className="w-8 h-8 text-primary-stitch" strokeWidth={1.5} />;
    case "brush": return <Paintbrush className="w-8 h-8 text-primary-stitch" strokeWidth={1.5} />;
    case "users": return <Users className="w-8 h-8 text-primary-stitch" strokeWidth={1.5} />;
    default: return <div className="w-8 h-8 bg-gray-200 rounded-full" />;
  }
};

export default function ProductSpecs({ specs }: { specs: Product["specs"] }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {specs.map((spec, idx) => (
        <div key={idx} className="p-6 bg-surface-container-low rounded-xl flex flex-col items-center text-center space-y-3">
          {getIcon(spec.icon)}
          <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
            {spec.label}
          </span>
          <span className="font-body-md font-semibold text-primary-stitch">
            {spec.value}
          </span>
        </div>
      ))}
    </div>
  );
}
