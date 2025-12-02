import { cn } from '@/lib/utils';
import type { PhoneMockupProps } from '@/types';

export const PhoneMockup = ({ children, className, showNotch = true }: PhoneMockupProps) => {
    return (
        <div className={cn("relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl", className)}>
            {/* Notch and Buttons */}
            {showNotch && (
                <div className="w-[148px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute z-20"></div>
            )}
            <div className="h-[32px] w-[3px] bg-gray-800 absolute -start-[17px] top-[72px] rounded-s-lg"></div>
            <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[124px] rounded-s-lg"></div>
            <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[178px] rounded-s-lg"></div>
            <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[17px] top-[142px] rounded-e-lg"></div>

            {/* Screen Container */}
            <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white dark:bg-gray-950 relative">
                {/* Status Bar Placeholder */}
                <div className="absolute top-0 left-0 w-full h-12 z-10 flex justify-between px-6 pt-3">
                    <div className="text-[10px] font-medium text-white">9:41</div>
                    <div className="flex gap-1.5 items-center">
                        <div className="w-4 h-2.5 border border-white/30 rounded-[2px] relative">
                            <div className="absolute inset-0.5 bg-white rounded-[1px]"></div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="h-full w-full overflow-hidden">
                    {children}
                </div>
            </div>
        </div>
    );
};
