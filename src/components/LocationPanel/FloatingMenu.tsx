import * as React from "react";
import styled from "@emotion/styled";
import FloatingMenuItem from "./FloatingMenuItem";

interface FloatingMenuProps {
  toggled: boolean
  parentToggled: any;
}
const StyledFloatingMenu = styled.div`
	position: absolute;
	right: 10%;
	bottom: 90%;
	height: 42px;
	text-align: right;
	border-radius: 100px;
	z-index: 9999;
	
}
`;

class FloatingMenu extends React.Component<FloatingMenuProps> {
    constructor(props: FloatingMenuProps) {
        super(props);
    }


    render() {
        let buttons = [];
        let className = "floating-menu";
        let icon = "location_on";
        let href = "#modal-close";

      if (this.props.toggled) {
            className += " open";
            icon = "clear";
            href = "#locationPanel"
        }
      buttons.push(<FloatingMenuItem icon={icon} action={this.props.parentToggled} href={href} key="m"/>);

        return(<StyledFloatingMenu className={className}>
                {buttons}
            </StyledFloatingMenu>);
    }
}

export default FloatingMenu;