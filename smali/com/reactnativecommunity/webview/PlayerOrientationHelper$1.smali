.class Lcom/reactnativecommunity/webview/PlayerOrientationHelper$1;
.super Landroid/view/OrientationEventListener;
.source "PlayerOrientationHelper.java"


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


# direct methods
.method constructor <init>(Landroid/content/Context;Landroid/app/Activity;)V
    .locals 0

    iput-object p2, p0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$1;->val$activity:Landroid/app/Activity;

    invoke-direct {p0, p1}, Landroid/view/OrientationEventListener;-><init>(Landroid/content/Context;)V

    return-void
.end method


# virtual methods
.method public onOrientationChanged(I)V
    .locals 5

    if-ltz p1, :cond_8

    sget-boolean v0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sPlayerActive:Z

    if-nez v0, :cond_0

    goto :goto_2

    :cond_0
    iget-object v0, p0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$1;->val$activity:Landroid/app/Activity;

    if-nez v0, :cond_1

    return-void

    :cond_1
    :try_start_0
    invoke-virtual {v0}, Landroid/app/Activity;->getContentResolver()Landroid/content/ContentResolver;
