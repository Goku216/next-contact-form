import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Edit, Key } from "lucide-react";

export default function TwoFactor() {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  return (
    <div className="max-w-md mx-auto p-6 space-y-6">
      {/* Two-factor authentication */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Switch
            checked={twoFactorEnabled}
            onCheckedChange={setTwoFactorEnabled}
            className="data-[state=checked]:bg-purple-600"
          />
          <span className="text-base font-medium text-gray-900">
            Two-factor authentication
          </span>
        </div>
      </div>

      {/* Change Password */}
      <div className="w-[386px] space-y-1">
        <Button
          variant="outline"
          className="w-full justify-start h-12 px-4 border-gray-300 hover:border-gray-400"
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center space-x-3">
              
              <Key className="w-5 h-5 text-[#71717A]" />
              <span className="text-sm font-medium text-gray-700">
                Change Password
              </span>
            </div>
            <Edit className="w-4 h-4 text-purple-600" />
          </div>
        </Button>
      </div>

      {/* Custom Signature Section */}
      <div className="space-y-3">
        <h3 className="text-base font-medium text-gray-900">Custom Signature</h3>
        <Button
          variant="outline"
          className="w-full justify-start h-12 px-4 border-gray-300 hover:border-gray-400"
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center space-x-3">
              <Key className="w-5 h-5 text-[#71717A]" />
              <span className="text-sm font-medium text-gray-700">
                Custom Signature
              </span>
            </div>
            <Edit className="w-4 h-4 text-purple-600" />
          </div>
        </Button>
      </div>
    </div>
  );
}