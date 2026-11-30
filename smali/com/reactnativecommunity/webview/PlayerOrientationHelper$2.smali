.class Lcom/reactnativecommunity/webview/PlayerOrientationHelper$2;
.super Ljava/lang/Object;
.source "PlayerOrientationHelper.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->enterPlayer(Landroid/app/Activity;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic val$activity:Landroid/app/Activity;

.field final synthetic val$mode:I


# direct methods
.method constructor <init>(Landroid/app/Activity;I)V
    .locals 0

    iput-object p1, p0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$2;->val$activity:Landroid/app/Activity;

    iput p2, p0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$2;->val$mode:I

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

