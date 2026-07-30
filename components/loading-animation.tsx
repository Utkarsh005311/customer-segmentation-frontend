'use client';

export function LoadingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-16">
      <div className="relative w-20 h-20 mb-6">
        {/* Outer ring */}
        <div className="absolute inset-0 border-4 border-border rounded-full" />

        {/* Rotating ring */}
        <div className="absolute inset-0 border-4 border-transparent border-t-primary border-r-primary rounded-full animate-spin" />

        {/* Inner pulsing circle */}
        <div className="absolute inset-2 bg-primary/10 rounded-full animate-pulse" />

        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full" />
      </div>

      <div className="space-y-3 text-center">
        <h3 className="text-lg font-semibold text-foreground">Analyzing Customers</h3>
        <p className="text-sm text-muted-foreground">
          Using AI to identify customer segments...
        </p>

        {/* Progress text with animation */}
        <div className="flex justify-center gap-1 pt-2">
          <span className="inline-block animate-bounce" style={{ animationDelay: '0s' }}>
            ●
          </span>
          <span className="inline-block animate-bounce" style={{ animationDelay: '0.2s' }}>
            ●
          </span>
          <span className="inline-block animate-bounce" style={{ animationDelay: '0.4s' }}>
            ●
          </span>
        </div>
      </div>
    </div>
  );
}
