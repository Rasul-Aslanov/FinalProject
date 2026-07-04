import React from "react";

const TemplatePreview = React.memo(function TemplatePreview({ category, isLight, image }) {
  const bgClass = isLight 
    ? "bg-slate-100 border-b border-slate-200" 
    : "bg-slate-950/80 border-b border-slate-900";

  return (
    <div className={`h-36 w-full rounded-t-2xl relative overflow-hidden flex flex-col justify-between ${bgClass}`}>
      {/* Browser Bar */}
      <div className={`flex justify-between items-center px-4 py-2.5 border-b shrink-0 ${isLight ? "border-slate-200" : "border-slate-900"}`}>
        <div className="flex space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 block" />
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 block" />
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 block" />
        </div>
        <div className={`w-14 h-1.5 rounded-full ${isLight ? "bg-slate-300" : "bg-slate-800"}`} />
      </div>

      {/* Visual cover image */}
      <div className="flex-1 overflow-hidden relative">
        {image ? (
          <img 
            src={image} 
            alt={category} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20" />
        )}
      </div>
    </div>
  );
});

export default TemplatePreview;
