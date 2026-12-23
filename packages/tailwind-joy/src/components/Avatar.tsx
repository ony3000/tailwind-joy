"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  AvatarProps,
  AvatarOwnerState,
  AvatarTypeMap,
} from "./AvatarProps.js";
import { PersonIcon as Person } from "../internal/icons.js";
import { AvatarGroupContext } from "./AvatarGroup.js";

const useUtilityClasses = (ownerState: AvatarOwnerState) => {
  const { size, variant, color, src, srcSet } = ownerState;

  const slots = {
    root: [
      "root",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
    img: [(src || srcSet) && "img"],
    fallback: ["fallback"],
  };

  return slotClasses("Avatar", slots);
};
type UseLoadedProps = {
  src?: string;
  srcSet?: string;
  crossOrigin?: any;
  referrerPolicy?: any;
};
function useLoaded({
  crossOrigin,
  referrerPolicy,
  src,
  srcSet,
}: UseLoadedProps) {
  const [loaded, setLoaded] = React.useState<string | boolean>(false);

  React.useEffect(() => {
    if (!src && !srcSet) {
      return undefined;
    }

    setLoaded(false);

    let active = true;
    const image = new Image();
    image.onload = () => {
      if (!active) {
        return;
      }
      setLoaded("loaded");
    };
    image.onerror = () => {
      if (!active) {
        return;
      }
      setLoaded("error");
    };
    image.crossOrigin = crossOrigin;
    image.referrerPolicy = referrerPolicy;
    if (src) {
      image.src = src;
    }
    if (srcSet) {
      image.srcset = srcSet;
    }

    return () => {
      active = false;
    };
  }, [crossOrigin, referrerPolicy, src, srcSet]);

  return loaded;
}
const Avatar = React.forwardRef(function Avatar(inProps, ref) {
  const props = inProps as AvatarProps;

  const groupContext = React.useContext(AvatarGroupContext);

  const {
    alt,
    color: colorProp = "neutral",
    size: sizeProp = "md",
    variant: variantProp = "soft",
    src,
    srcSet,
    children: childrenProp,
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;
  const variant = inProps.variant || groupContext?.variant || variantProp;
  const color = inProps.color || groupContext?.color || colorProp;
  const size = inProps.size || groupContext?.size || sizeProp;

  let children = null;

  const ownerState = {
    ...props,
    color,
    size,
    variant,
    grouped: !!groupContext,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [classes.root, "tj-surface"],
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  const [SlotImg, imageProps] = useSlot("img", {
    additionalProps: {
      alt,
      src,
      srcSet,
    },
    className: classes.img,
    elementType: "img",
    externalForwardedProps,
    ownerState,
  });

  const [SlotFallback, fallbackProps] = useSlot("fallback", {
    className: classes.fallback,
    elementType: Person,
    externalForwardedProps,
    ownerState,
  });

  // Use a hook instead of onError on the img element to support server-side rendering.
  const loaded = useLoaded({
    ...imageProps,
    src,
    srcSet,
  });

  const hasImg = src || srcSet;
  const hasImgNotFailing = hasImg && loaded !== "error";

  if (hasImgNotFailing) {
    children = <SlotImg {...imageProps} />;
  } else if (childrenProp != null) {
    children = childrenProp;
  } else if (alt) {
    children = alt[0];
  } else {
    children = <SlotFallback {...fallbackProps} />;
  }

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<AvatarTypeMap>;
export default Avatar;
