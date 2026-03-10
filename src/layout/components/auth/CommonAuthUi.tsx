
import { Button } from "@/components/ui/button";
export const OrSeparator = () => (
    <section className={`flex items-center justify-center gap-2 my-4`}>
        <p className="w-16" />
        <span className="text-sm text-muted-foreground font-medium">OR</span>
        <p className="w-16" />
    </section>
);



interface ButtonComponentProps {
    buttonName: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
    type?: "submit" | "button";
}

export const ButtonComponent: React.FC<ButtonComponentProps> = ({ buttonName, onClick, type = 'button', disabled = false, className }) => {
    return (<Button variant="ws" disabled={disabled} onClick={onClick} type={type} className={`mt-4 w-full rounded-sm bg-primaryBg text-lg uppercase disabled:bg-muted-foreground ${className}`}>
        {buttonName}
    </Button>);
};

export default ButtonComponent;
