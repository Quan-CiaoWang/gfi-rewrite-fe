import React from "react";
import { Icon } from "@/components/Icon";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

interface LoadingDialogProps {
  isLoading: boolean;
}

const LoadingDialog: React.FC<LoadingDialogProps> = ({ isLoading }) => (
  <AlertDialog open={isLoading}>
    <AlertDialogContent className="flex items-center justify-center">
      <Icon name="LoaderPinwheel" className="animate-spin w-6 h-6" />
      <AlertDialogHeader>
        <AlertDialogTitle>AI is doing its job...</AlertDialogTitle>
      </AlertDialogHeader>
    </AlertDialogContent>
  </AlertDialog>
);

export default LoadingDialog;
